
-- Apply after staging-foundation.sql. Draft: not for production deployment yet.
begin;
-- Same first-round random draw as the ordinary tournament. Later rounds
-- pair the actual winners, prioritizing those who have already had a BYE
-- for real matches (same ordering as kf_advance_tournament_auto).
create function kf_wc.make_round(p_cycle uuid,p_round integer,p_players uuid[])
returns void language plpgsql set search_path='' as $$
declare i integer:=1; n integer:=coalesce(cardinality(p_players),0); b uuid;
begin
 if n<2 then raise exception 'At least two players required'; end if;
 while i<=n loop
  b:=p_players[i+1];
  insert into kf_wc.series(cycle_id,stage,round_no,match_no,player_a,player_b,best_of,status,winner,ready_at)
  values(p_cycle,'contender',p_round,(i+1)/2,p_players[i],b,3,
  case when b is null then 'completed' else 'ready' end,
  case when b is null then p_players[i] else null end,
  case when b is not null then now() else null end);
  i:=i+2;
 end loop;
end $$;

create function public.kf_wc_start_contenders() returns jsonb
language plpgsql security definer set search_path='' as $$
declare cid uuid; players uuid[]; n integer;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 select id into cid from kf_wc.cycles where status='registration' for update;
 if cid is null then raise exception 'Registration not open'; end if;
 select array_agg(player_id order by random()) into players from kf_wc.eligible
 where cycle_id=cid and registered_at is not null;
 n:=coalesce(cardinality(players),0);
 if n<2 then raise exception 'Need at least two registered players'; end if;
 update kf_wc.cycles set status='contenders' where id=cid;
 perform kf_wc.make_round(cid,1,players);
 return jsonb_build_object('players',n,'matches',n/2,'byes',n%2);
end $$;

-- Called exclusively from the trusted game finalization path, while the
-- cycle row is locked. No public RPC accepts a player-supplied winner.
create function kf_wc.advance_round(p_cycle uuid,p_round integer)
returns void language plpgsql set search_path='' as $$
declare players uuid[]; n integer;
begin
 perform 1 from kf_wc.cycles where id=p_cycle and status='contenders' for update;
 if not found then return; end if;
 if exists(select 1 from kf_wc.series where cycle_id=p_cycle and stage='contender' and round_no=p_round and status<>'completed') then return; end if;
 if exists(select 1 from kf_wc.series where cycle_id=p_cycle and stage='contender' and round_no>p_round) then return; end if;
 select array_agg(s.winner order by
  (select count(*) from kf_wc.series b where b.cycle_id=p_cycle and b.stage='contender' and b.winner=s.winner and b.player_b is null and b.status='completed') desc,
  e.registered_at nulls last,s.winner)
 into players
 from kf_wc.series s join kf_wc.eligible e on e.cycle_id=s.cycle_id and e.player_id=s.winner
 where s.cycle_id=p_cycle and s.stage='contender' and s.round_no=p_round and s.status='completed';
 n:=coalesce(cardinality(players),0);
 if n=1 then
  update kf_wc.cycles set challenger=players[1],status='challenger_ready' where id=p_cycle;
 elsif n>1 then
  perform kf_wc.make_round(p_cycle,p_round+1,players);
 end if;
end $$;

-- Actual draws score 0.5 each. Use the live Overall leaderboard ordering
-- after game two to skip a mathematically unnecessary third game, and
-- after game three to resolve an equal final score.
-- p_game must identify an already finalized server-side game.
create function kf_wc.record_contender_result(p_game uuid)
returns void language plpgsql set search_path='' as $$
declare cid uuid; sid uuid; s kf_wc.series%rowtype;
 g public.kf_games%rowtype; a_score numeric; b_score numeric; w uuid;
 resolved text; idx integer; games_done integer; higher_rank uuid;
begin
 select x.series_id,y.cycle_id into sid,cid from kf_wc.series_games x
 join kf_wc.series y on y.id=x.series_id where x.game_id=p_game and y.stage='contender';
 if sid is null then return; end if;
 perform 1 from kf_wc.cycles where id=cid and status='contenders' for update;
 if not found then return; end if;
 select * into s from kf_wc.series where id=sid for update;
 if s.status not in ('active','ready') then return; end if;
 select * into g from public.kf_games where id=p_game and status='completed';
 if not found then return; end if;
 select game_no into idx from kf_wc.series_games where game_id=p_game and result is null and white_id=g.white_id and black_id=g.black_id for update;
 if not found then return; end if;
 if g.result='1/2-1/2' and g.winner_id is null then resolved:='draw';
 elsif g.result='1-0' and g.winner_id=g.white_id then resolved:='white';
 elsif g.result='0-1' and g.winner_id=g.black_id then resolved:='black';
 else raise exception 'Invalid finalized championship result'; end if;
 update kf_wc.series_games set result=resolved,finished_at=now() where game_id=p_game and result is null;
 select coalesce(sum(case when result='draw' then 0.5 when (result='white' and white_id=s.player_a) or (result='black' and black_id=s.player_a) then 1 else 0 end),0),
 coalesce(sum(case when result='draw' then 0.5 when (result='white' and white_id=s.player_b) or (result='black' and black_id=s.player_b) then 1 else 0 end),0),
 count(*) filter(where result is not null)
 into a_score,b_score,games_done from kf_wc.series_games where series_id=s.id;
 if (games_done=2 and abs(a_score-b_score)=1) or (games_done=3 and a_score=b_score) then
  -- Same ordering as kf_leaderboard_page('overall').
  select u.id into higher_rank from auth.users u
  left join public.kf_player_stats ps on ps.user_id=u.id
  where u.id in (s.player_a,s.player_b)
  order by coalesce(ps.wins,0)::bigint+coalesce(ps.bt_wins,0)+20::bigint*coalesce(ps.tournament_wins,0) desc,u.id asc
  limit 1;
 end if;
 if games_done=2 then
  if a_score=2 or (a_score=1.5 and higher_rank=s.player_a) then w:=s.player_a;
  elsif b_score=2 or (b_score=1.5 and higher_rank=s.player_b) then w:=s.player_b;
  end if;
 elsif games_done=3 then
  w:=case when a_score>b_score then s.player_a when b_score>a_score then s.player_b else higher_rank end;
  if w is null then raise exception 'Cannot resolve contender rank'; end if;
 end if;
 if w is not null then
  update kf_wc.series set status='completed',winner=w where id=s.id;
  perform kf_wc.advance_round(cid,s.round_no);
 else
  update kf_wc.series set status='ready',ready_at=now() where id=s.id;
 end if;
end $$;

revoke all on function kf_wc.make_round(uuid,integer,uuid[]),kf_wc.advance_round(uuid,integer),kf_wc.record_contender_result(uuid) from public,anon,authenticated;
revoke all on function public.kf_wc_start_contenders() from public,anon,authenticated;
grant execute on function public.kf_wc_start_contenders() to authenticated;
commit;
