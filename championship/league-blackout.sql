-- Install after staging-foundation.sql and game-integration.sql.
begin;
-- Half-open reserved interval: 15 minutes before, 75 minutes after.
-- Same reservation source for scheduling, validation and the league UI.
-- During a live overrun, reserve through the next half-hour cell; the
-- rolling end is stable between half-hour boundaries. Completed overruns
-- retain their actual end for rejecting historical overlaps.
create function kf_wc.reserved_windows()
returns table(block_start timestamptz,block_end timestamptz)
language sql stable set search_path='' as $$
 select c.starts_at-interval '15 minutes',
 greatest(c.starts_at+interval '75 minutes',
   case when c.status='live' then
      to_timestamp(ceil(extract(epoch from statement_timestamp())/1800)*1800)+interval '30 minutes'
   else h.recorded_at end)
 from kf_wc.cycles c left join kf_wc.belt_history h on h.cycle_id=c.id
 where c.status in ('scheduled','live','completed') and c.starts_at is not null
$$;
create function kf_wc.overlaps_reserved(a timestamptz,b timestamptz) returns boolean
language sql stable set search_path='' as $$
 select exists(select 1 from kf_wc.reserved_windows() w where a<w.block_end and b>w.block_start)
$$;

-- Strip reserved half-hour cells from older selections and the worker feed.
-- Merge consecutive safe cells so the worker retains the original range semantics.
create function kf_wc.league_safe_windows(p_windows jsonb) returns jsonb
language sql stable set search_path='' as $$
 with slots as (
  select distinct s as a
  from jsonb_array_elements(coalesce(p_windows,'[]'::jsonb)) w
  cross join lateral generate_series((w->>'start')::timestamptz,(w->>'end')::timestamptz-interval '30 minutes',interval '30 minutes') s
  where not kf_wc.overlaps_reserved(s,s+interval '30 minutes')
 ), runs as (
  select a,a-row_number() over(order by a)*interval '30 minutes' as grp from slots
 ), merged as (
  select min(a) a,max(a)+interval '30 minutes' b from runs group by grp
 )
 select coalesce(jsonb_agg(jsonb_build_object('start',a,'end',b) order by a),'[]'::jsonb) from merged
$$;

-- Final database gate, including external worker and direct fixture inserts.
create function kf_wc.guard_league_fixture() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 perform pg_advisory_xact_lock(72941027);
 if kf_wc.overlaps_reserved(new.starts,new.starts+interval '15 minutes') then
  raise exception 'League time reserved for World Championship';
 end if;
 return new;
end $$;
create trigger kf_wc_guard_league_fixture before insert or update of starts on kf_league.fixtures
for each row execute function kf_wc.guard_league_fixture();

CREATE OR REPLACE FUNCTION public.kf_league_choices(cutoff timestamp with time zone, windows jsonb, mode text, style jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; w jsonb; a timestamptz; b timestamptz;
 normalized_windows jsonb := '[]'::jsonb;
begin
 perform pg_advisory_xact_lock(72941027);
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
 perform pg_advisory_xact_lock(72941027);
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
 cross join lateral jsonb_array_elements(kf_wc.league_safe_windows(me.second_windows)) mw
 cross join lateral jsonb_array_elements(kf_wc.league_safe_windows(m.second_windows)) pw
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

CREATE OR REPLACE FUNCTION public.kf_league_board()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  me kf_league.members;
  g kf_league.groups;
  cutoff timestamptz;
begin
  select * into me from kf_league.members where user_id=auth.uid();
  if not found then return null; end if;
  select * into strict g from kf_league.groups where id=me.group_id;
  cutoff:=g.deadline+g.round_no*interval '24 hours';
  return jsonb_build_object(
    'group_id',g.id,
    'round',g.round_no,
    'finished',g.finished,
    'deadline',cutoff,
    'mode',me.mode,
    'style',me.style,
    'windows',kf_wc.league_safe_windows(me.windows),
    'championship_blocks',coalesce((select jsonb_agg(jsonb_build_object('start',block_start,'end',block_end) order by block_start) from kf_wc.reserved_windows() where block_end>now()),'[]'::jsonb),
    'expelled',me.expelled_at is not null,
    'second_chance',case when kf_league.second_eligible(g.id,me.user_id,g.round_no) and not g.finished then jsonb_build_object(
      'day',g.round_no,'closes',cutoff-interval '30 minutes','end',cutoff,
      'windows',kf_wc.league_safe_windows(me.second_windows),'can_edit',now()<cutoff-interval '30 minutes',
      'peers',coalesce((select jsonb_agg(jsonb_build_object('player',m.user_id,'name',u.raw_user_meta_data->>'username','windows',kf_wc.league_safe_windows(m.second_windows)) order by m.lot)
        from kf_league.members m join auth.users u on u.id=m.user_id
        where m.group_id=g.id and m.user_id<>me.user_id and kf_league.second_eligible(g.id,m.user_id,g.round_no)
        and not (exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=me.user_id and f.guest=m.user_id)
          and exists(select 1 from kf_league.fixtures f where f.gid=g.id and f.host=m.user_id and f.guest=me.user_id))),'[]'::jsonb)
    ) else null end,
    'active_players',(select count(*) from kf_league.members where group_id=g.id and expelled_at is null),
    'can_edit',me.expelled_at is null and not g.finished and g.round_no<18 and cutoff>now() and not exists(
      select from kf_league.fixtures
      where gid=g.id and day=g.round_no and me.user_id in(host,guest) and state in('scheduled','playing')
    ),
    'standings',case when g.finished then
      (select jsonb_agg(to_jsonb(t) order by place) from kf_league.final_table t where gid=g.id)
      else (select coalesce(jsonb_agg(to_jsonb(r) || jsonb_build_object('expelled',false,'entry_level',(select m.entry_level from kf_league.members m where m.group_id=g.id and m.user_id=r.player)) order by place),'[]'::jsonb) from kf_league.ranks(g.id) r) || coalesce((select jsonb_agg(jsonb_build_object('player',m.user_id,'name',coalesce(u.raw_user_meta_data->>'username','Player'),'points',0,'place',null,'expelled',true,'entry_level',m.entry_level,'next_level',greatest(1,m.entry_level-1)) order by m.lot) from kf_league.members m join auth.users u on u.id=m.user_id where m.group_id=g.id and m.expelled_at is not null),'[]'::jsonb) end,
    'availability_by_player',coalesce(
      (select jsonb_object_agg(m.user_id::text,kf_wc.league_safe_windows(m.windows))
       from kf_league.members m where m.group_id=g.id),'{}'::jsonb),
    'matches',coalesce((
      select jsonb_agg(
        to_jsonb(f)||jsonb_build_object(
          'home_name',h.raw_user_meta_data->>'username',
          'away_name',a.raw_user_meta_data->>'username',
          'home_avatar',case when h.raw_user_meta_data->>'avatar_url' ~ '^https://' then h.raw_user_meta_data->>'avatar_url' end,
          'away_avatar',case when a.raw_user_meta_data->>'avatar_url' ~ '^https://' then a.raw_user_meta_data->>'avatar_url' end
        ) order by f.day,f.starts
      )
      from kf_league.valid_fixtures f
      left join auth.users h on h.id=f.host
      left join auth.users a on a.id=f.guest
      where f.gid=g.id
    ),'[]'::jsonb)
  );
end
$function$;

CREATE OR REPLACE FUNCTION public.kf_league_round_exchange(key uuid, matches jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; cutoff timestamptz; x jsonb; a uuid; b uuid; t timestamptz; used uuid[]:='{}'; m kf_league.members;
begin
 perform pg_advisory_xact_lock(72941027);
 perform kf_league.require_worker('schedule',key);
 select * into g from kf_league.groups where ticket=key and not finished and round_no<18 and retry_at>clock_timestamp() for update;
 if not found then return null; end if;
 cutoff:=g.deadline+g.round_no*interval '24 hours';
 if matches is null then
 return jsonb_build_object('announced',extract(epoch from clock_timestamp()+interval '5 seconds')*1000,'end',extract(epoch from cutoff+interval '24 hours')*1000,
 'players',coalesce((select jsonb_agg(jsonb_build_object('id',user_id,'windows',kf_wc.league_safe_windows(windows)) order by lot) from kf_league.members where group_id=g.id and expelled_at is null),'[]'::jsonb),
 'history',coalesce((select jsonb_agg(jsonb_build_object('host',host,'guest',guest)) from kf_league.valid_fixtures where gid=g.id),'[]'::jsonb));
 end if;
 if jsonb_typeof(matches)<>'array' or jsonb_array_length(matches)>5 then raise exception 'Invalid pairing'; end if;
 for x in select value from jsonb_array_elements(matches) loop
 a:=(x->>'host')::uuid; b:=(x->>'guest')::uuid; t:=to_timestamp((x->>'start')::double precision/1000);
 if kf_wc.overlaps_reserved(t,t+interval '15 minutes') or a=b or a=any(used) or b=any(used) or t<clock_timestamp()+interval '15 minutes' or mod(extract(epoch from t),900)<>0 or t+interval '15 minutes'>cutoff+interval '24 hours'
 or 2<>(select count(*) from kf_league.members m1 where m1.group_id=g.id and m1.expelled_at is null and m1.user_id in(a,b) and exists(select 1 from jsonb_array_elements(m1.windows) w where (w->>'start')::timestamptz<=t and (w->>'end')::timestamptz>=t+interval '15 minutes'))
 then raise exception 'Invalid pairing'; end if;
 used:=used||array[a,b]; select * into strict m from kf_league.members where user_id=a;
 insert into kf_league.fixtures(gid,day,host,guest,starts,mode,style) values(g.id,g.round_no+1,a,b,t,m.mode,m.style);
 end loop;
 update kf_league.groups set round_no=round_no+1,ticket=null,retry_at=null where id=g.id;
 update kf_league.members set second_day=case when expelled_at is null and windows<>'[]'::jsonb and not(user_id=any(used)) then g.round_no+1 else null end, second_windows='[]'::jsonb, second_mode=mode, second_style=style, windows='[]'::jsonb where group_id=g.id;
 return 'true'::jsonb;
end $function$;

CREATE OR REPLACE FUNCTION kf_league.valid_availability_window(starts_at timestamp with time zone, ends_at timestamp with time zone, earliest_start timestamp with time zone, latest_end timestamp with time zone)
 RETURNS boolean
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select coalesce(
    isfinite(starts_at) and isfinite(ends_at)
    and starts_at >= earliest_start and ends_at <= latest_end
    and ends_at > starts_at
    and not kf_wc.overlaps_reserved(starts_at,ends_at)
    and mod(extract(epoch from starts_at), 1800) = 0
    and mod(extract(epoch from ends_at), 1800) = 0,
    false
  )
$function$;
CREATE OR REPLACE FUNCTION kf_league.tick()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; f kf_league.fixtures; k uuid;
begin
 -- Match the lock order of all other league scheduling writers.
 if not pg_try_advisory_xact_lock(72941027) then return; end if;
 for g in select * from kf_league.groups where not finished and deadline+round_no*interval '24 hours'<=now()
 and (retry_at is null or retry_at<=now()) for update skip locked loop
 if g.round_no<18 then
   perform kf_league.expel_missing(g.id);
   if (select count(*) from kf_league.members where group_id=g.id and expelled_at is null)<2 or (not exists(select 1 from kf_league.valid_fixtures where gid=g.id and state in ('scheduled','playing')) and (select count(*) from kf_league.valid_fixtures where gid=g.id and state in ('won','draw')) >= (select count(*)*(count(*)-1) from kf_league.members where group_id=g.id and expelled_at is null)) then
     update kf_league.groups set round_no=18,ticket=null,retry_at=null where id=g.id;
     g.round_no:=18;
   end if;
 end if;
 if g.round_no<18 then
 k:=gen_random_uuid();
 update kf_league.groups set ticket=k,retry_at=now()+interval '2 minutes' where id=g.id;
 perform net.http_post(url:='https://pjurtwipcrwzyofrbqkb.supabase.co/functions/v1/kf-league-schedule',body:=jsonb_build_object('key',k),headers:=jsonb_build_object('Content-Type','application/json','x-kf-worker-proof',kf_league.worker_signature('schedule',k)),timeout_milliseconds:=20000);
 elsif not exists(select 1 from kf_league.fixtures where gid=g.id and state in('scheduled','playing')) then
 insert into kf_league.final_table(gid,player,name,points,place,next_level,expelled) select g.id,r.player,r.name,r.points,r.place,greatest(1,m.entry_level+case when r.place<=5 then 1 else -1 end),false from kf_league.ranks(g.id) r join kf_league.members m on m.group_id=g.id and m.user_id=r.player;
 insert into kf_league.final_table(gid,player,name,points,place,next_level,expelled) select g.id,m.user_id,coalesce(u.raw_user_meta_data->>'username','Player'),0,(select count(*) from kf_league.members where group_id=g.id and expelled_at is null)+row_number() over(order by m.lot),greatest(1,m.entry_level-1),true from kf_league.members m join auth.users u on u.id=m.user_id where m.group_id=g.id and m.expelled_at is not null;
 insert into kf_league.levels(user_id,level) select player,next_level from kf_league.final_table where gid=g.id
 on conflict(user_id) do update set level=excluded.level;
 update kf_league.groups set finished=true,finished_at=clock_timestamp() where id=g.id;
 end if;
 end loop;
 for f in select * from kf_league.fixtures where state='scheduled' and starts<=now() order by starts for update skip locked loop
 -- Do not start or expire any scheduled fixture during the actual blackout.
 if kf_wc.window_locked() then exit; end if;
 if f.starts < now()-interval '2 minutes' then update kf_league.fixtures set state='cancelled' where id=f.id; continue; end if;
 insert into public.kf_games(id,white_id,black_id,white_username,black_username,white_avatar,black_avatar,white_wins,black_wins,status,is_roulette,is_bloodblade)
 select f.id,a.id,b.id,coalesce(a.raw_user_meta_data->>'username','Player'),coalesce(b.raw_user_meta_data->>'username','Player'),
 a.raw_user_meta_data->>'avatar_url',b.raw_user_meta_data->>'avatar_url',coalesce(sa.wins,0),coalesce(sb.wins,0),'active',f.mode='roulette',f.mode='bloodblade'
 from auth.users a join auth.users b on b.id=f.guest left join public.kf_player_stats sa on sa.user_id=a.id left join public.kf_player_stats sb on sb.user_id=b.id where a.id=f.host;
 update kf_league.fixtures set state=case when exists(select 1 from public.kf_games where id=f.id) then 'playing' else 'cancelled' end where id=f.id;
 end loop;
 update public.kf_games game set status='cancelled',completed_at=now(),updated_at=now() from kf_league.fixtures stale
 where game.id=stale.id and stale.mode='roulette' and stale.state='playing' and game.status='active' and game.roulette_opening_applied_at is null and game.created_at<now()-interval '1 minute';
end $function$;

revoke all on function kf_wc.reserved_windows() from public,anon,authenticated;
revoke all on function kf_wc.overlaps_reserved(timestamptz,timestamptz),kf_wc.league_safe_windows(jsonb),kf_wc.guard_league_fixture() from public,anon,authenticated;
commit;
