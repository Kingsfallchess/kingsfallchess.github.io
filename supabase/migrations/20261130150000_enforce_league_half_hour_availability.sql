-- The app offers half-hour boundaries measured from the Unix epoch.
create or replace function kf_league.valid_availability_window(
  starts_at timestamptz, ends_at timestamptz,
  earliest_start timestamptz, latest_end timestamptz
) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(
    isfinite(starts_at) and isfinite(ends_at)
    and starts_at >= earliest_start and ends_at <= latest_end
    and ends_at > starts_at
    and mod(extract(epoch from starts_at), 1800) = 0
    and mod(extract(epoch from ends_at), 1800) = 0,
    false
  )
$$;
revoke all on function kf_league.valid_availability_window(timestamptz,timestamptz,timestamptz,timestamptz)
  from public, anon, authenticated;

CREATE OR REPLACE FUNCTION public.kf_league_choices(cutoff timestamp with time zone, windows jsonb, mode text, style jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; w jsonb; a timestamptz; b timestamptz;
 normalized_windows jsonb := '[]'::jsonb;
begin
 select groups.* into g from kf_league.groups groups join kf_league.members m on m.group_id=groups.id where m.user_id=auth.uid() for update of groups;
 if not found or exists(select 1 from kf_league.members where user_id=auth.uid() and expelled_at is not null) or g.finished or g.round_no>=18 or cutoff is distinct from g.deadline+g.round_no*interval '24 hours' or clock_timestamp()>=cutoff
 or exists(select 1 from kf_league.fixtures where gid=g.id and day=g.round_no and auth.uid() in(host,guest) and state in('scheduled','playing')) then raise exception 'Availability closed'; end if;
 if jsonb_typeof(windows) is distinct from 'array' or jsonb_array_length(windows)>96 or mode not in ('classic','roulette','bloodblade') or mode is null
 or jsonb_typeof(style) is distinct from 'object' or length(style::text)>200 then raise exception 'Invalid choices'; end if;
 for w in select value from jsonb_array_elements(windows) loop
 a:=(w->>'start')::timestamptz;b:=(w->>'end')::timestamptz;
 if not kf_league.valid_availability_window(a, b, cutoff+interval '15 minutes', cutoff+interval '24 hours') then
   raise exception 'Invalid windows';
 end if;
 normalized_windows := normalized_windows || jsonb_build_array(jsonb_build_object('start', a, 'end', b));
 end loop;
 update kf_league.members set windows=normalized_windows,mode=kf_league_choices.mode,style=kf_league_choices.style where user_id=auth.uid();
end $function$;

CREATE OR REPLACE FUNCTION public.kf_league_second_chance(day_no integer, windows jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; me kf_league.members; peer kf_league.members; player uuid:=auth.uid(); cutoff timestamptz; a timestamptz; b timestamptz; slot timestamptz; choice record; host_id uuid; guest_id uuid; host_member kf_league.members; w jsonb; match_key uuid;
 normalized_windows jsonb := '[]'::jsonb;
begin
 select * into g from kf_league.groups where id=(select group_id from kf_league.members where user_id=player) for update;
 if not found or g.finished or g.round_no<>day_no or not kf_league.second_eligible(g.id,player,day_no) then raise exception 'Second chance unavailable'; end if;
 cutoff:=g.deadline+g.round_no*interval '24 hours';
 if clock_timestamp()>=cutoff-interval '30 minutes' then raise exception 'Second chance closed'; end if;
 if jsonb_typeof(windows) is distinct from 'array' or jsonb_array_length(windows)>48 then raise exception 'Invalid windows'; end if;
 for w in select value from jsonb_array_elements(windows) loop
  a:=(w->>'start')::timestamptz; b:=(w->>'end')::timestamptz;
  if not kf_league.valid_availability_window(a, b, greatest(g.deadline+(day_no-1)*interval '24 hours', clock_timestamp()+interval '15 minutes'), cutoff) then
   raise exception 'Invalid windows';
 end if;
 normalized_windows := normalized_windows || jsonb_build_array(jsonb_build_object('start', a, 'end', b));
 end loop;
 update kf_league.members m set second_windows=normalized_windows where m.user_id=player returning * into me;
 select m.user_id as peer_id, s.start_time into choice
 from kf_league.members m
 cross join lateral jsonb_array_elements(me.second_windows) mw
 cross join lateral jsonb_array_elements(m.second_windows) pw
 cross join lateral (select to_timestamp(ceil(extract(epoch from greatest((mw->>'start')::timestamptz,(pw->>'start')::timestamptz,clock_timestamp()+interval '15 minutes 5 seconds'))/900)*900) as start_time) s
 where m.group_id=g.id and m.user_id<>player and kf_league.second_eligible(g.id,m.user_id,day_no)
 and s.start_time+interval '15 minutes'<=least((mw->>'end')::timestamptz,(pw->>'end')::timestamptz,cutoff)
 and not (exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=player and f.guest=m.user_id)
 and exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=m.user_id and f.guest=player))
 order by s.start_time,m.lot limit 1;
 if not found then return jsonb_build_object('matched',false); end if;
 select * into strict peer from kf_league.members where user_id=choice.peer_id;
 if exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=player and f.guest=peer.user_id) then host_id:=peer.user_id; guest_id:=player;
 elsif exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=peer.user_id and f.guest=player) then host_id:=player; guest_id:=peer.user_id;
 elsif me.lot<peer.lot then host_id:=player; guest_id:=peer.user_id;
 else host_id:=peer.user_id; guest_id:=player; end if;
 select * into strict host_member from kf_league.members where user_id=host_id;
 insert into kf_league.fixtures(gid,day,host,guest,starts,mode,style)
 values(g.id,day_no,host_id,guest_id,choice.start_time,coalesce(host_member.second_mode,'classic'),coalesce(host_member.second_style,'{}'::jsonb)) returning id into match_key;
 insert into kf_mail.outbox(gid,player,event,deadline) values(g.id,host_id,'second:'||match_key::text,choice.start_time),(g.id,guest_id,'second:'||match_key::text,choice.start_time) on conflict do nothing;
 return jsonb_build_object('matched',true,'match_id',match_key,'starts',choice.start_time);
end $function$;
