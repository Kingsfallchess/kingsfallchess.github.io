
begin;
-- Deliberately separate public spectator feed from private player channels.
create function kf_wc.public_board(g public.kf_games) returns jsonb
language sql stable set search_path='' as $$
 select jsonb_build_object('id',g.id,'fen',g.fen,'turn',g.turn,'status',g.status,
 'result',g.result,'white_name',g.white_username,'black_name',g.black_username,
 'white_time',g.white_time_left,'black_time',g.black_time_left,
 'anchor',coalesce(g.last_move_at,g.clock_started_at),'updated_at',g.updated_at)
$$;
create function public.kf_wc_watch() returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_build_object('server_now',now(),'event_id',c.id,'series_status',s.status,
 'champion',kf_wc.player(c.champion),'challenger',kf_wc.player(c.challenger),
 'ready_at',s.ready_at,'game_number',x.game_no,'board',case when g.id is not null then kf_wc.public_board(g) else null end,
 'champion_score',coalesce((select sum(case when a.result='draw' then 0.5 when (a.result='white' and a.white_id=c.champion) or (a.result='black' and a.black_id=c.champion) then 1 else 0 end) from kf_wc.series_games a where a.series_id=s.id),0),
 'challenger_score',coalesce((select sum(case when a.result='draw' then 0.5 when (a.result='white' and a.white_id=c.challenger) or (a.result='black' and a.black_id=c.challenger) then 1 else 0 end) from kf_wc.series_games a where a.series_id=s.id),0),
 'winner',kf_wc.player(s.winner))
 from kf_wc.cycles c join kf_wc.series s on s.cycle_id=c.id and s.stage='title'
 left join lateral(select * from kf_wc.series_games where series_id=s.id order by game_no desc limit 1) x on true
 left join public.kf_games g on g.id=x.game_id and g.is_championship_title
 where c.status in ('live','completed') and (c.status='live' or c.starts_at>now()-interval '2 hours')
 order by c.created_at desc limit 1
$$;
-- Receive only. No INSERT policy, no access to the private game channel.
create policy kf_wc_watch_receive on realtime.messages for select to anon,authenticated
 using (realtime.topic()='kf-wc-spectator-v1' and extension='broadcast');
create function kf_wc.watch_broadcast() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if tg_op='UPDATE' then
  if old.fen is not distinct from new.fen and old.status is not distinct from new.status and old.last_move_at is not distinct from new.last_move_at then return new; end if;
 end if;
 -- Best-effort notification: the authoritative read-only RPC is the fallback.
 begin
  perform realtime.send(kf_wc.public_board(new),'board','kf-wc-spectator-v1',true);
 exception when others then raise warning 'Championship spectator notification unavailable';
 end;
 return new;
end $$;
create trigger kf_wc_watch_broadcast after insert or update on public.kf_games
 for each row when(new.is_championship_title) execute function kf_wc.watch_broadcast();
revoke all on function kf_wc.public_board(public.kf_games),kf_wc.watch_broadcast(),public.kf_wc_watch() from public,anon,authenticated;
grant execute on function public.kf_wc_watch() to anon,authenticated;
commit;
