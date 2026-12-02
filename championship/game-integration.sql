
-- Apply after staging-foundation.sql and contender-bracket.sql, in staging only.
begin;
alter table public.kf_games add column is_championship boolean not null default false,
 add column is_championship_title boolean not null default false,
 add constraint kf_wc_title_requires_championship check (not is_championship_title or is_championship);

-- Match window is authoritative on the game server, not a client timer.
create function kf_wc.window_locked() returns boolean
language sql volatile set search_path='' as $$
 select exists(select 1 from kf_wc.cycles where status in ('scheduled','live','completed')
 and starts_at is not null and clock_timestamp()>=starts_at-interval '15 minutes'
 and (clock_timestamp()<starts_at+interval '75 minutes' or status='live'))
$$;

-- Private game mapping is installed before inserting the game. A direct
-- client insert cannot impersonate a championship game or alter its marker.
create function kf_wc.guard_game() returns trigger
language plpgsql security definer set search_path='' as $$
declare m kf_wc.series_games%rowtype;
begin
 if tg_op='INSERT' then
  perform pg_advisory_xact_lock(72941026);
  select * into m from kf_wc.series_games where game_id=new.id;
  if new.is_championship then
   if not new.is_championship_title and kf_wc.window_locked() then
    raise exception 'Championship Night: other games temporarily suspended';
   end if;
   if m.game_id is null or new.is_championship_title is distinct from (select stage='title' from kf_wc.series where id=m.series_id) or new.white_id is distinct from m.white_id or new.black_id is distinct from m.black_id
    or new.status is distinct from 'active' or new.is_tournament or new.is_roulette or new.is_bloodblade
    or new.tournament_match_id is not null or new.white_handicap is not null or new.black_handicap is not null
   then raise exception 'Invalid championship game'; end if;
   if exists(select 1 from public.kf_games g where g.status='active' and
   (g.white_id in (new.white_id,new.black_id) or g.black_id in (new.white_id,new.black_id))) then
    raise exception 'A player is already in an active game';
   end if;
  else
   if m.game_id is not null then raise exception 'Reserved championship game'; end if;
   if kf_wc.window_locked() then raise exception 'Championship Night: other games temporarily suspended'; end if;
   if exists(select 1 from public.kf_games g where g.status='active' and g.is_championship and
   (g.white_id in (new.white_id,new.black_id) or g.black_id in (new.white_id,new.black_id))) then
    raise exception 'A player is in a championship game';
   end if;
  end if;
  return new;
 end if;
 if new.is_championship is distinct from old.is_championship or new.is_championship_title is distinct from old.is_championship_title then raise exception 'Immutable game type'; end if;
 -- Reject new rematch requests and acceptances on ordinary completed boards
 -- during the reservation. Declines and expiry remain possible.
 if not old.is_championship and new.rematch_status is distinct from old.rematch_status
 and new.rematch_status in ('pending','accepted') and kf_wc.window_locked() then
  raise exception 'Championship Night: rematches temporarily suspended';
 end if;
 if old.is_championship then
  if new.white_id is distinct from old.white_id or new.black_id is distinct from old.black_id
   or new.is_tournament is distinct from old.is_tournament
   or new.is_roulette is distinct from old.is_roulette
   or new.is_bloodblade is distinct from old.is_bloodblade
   or new.tournament_match_id is distinct from old.tournament_match_id
   or new.white_handicap is distinct from old.white_handicap
   or new.black_handicap is distinct from old.black_handicap
   or new.rematch_status is distinct from old.rematch_status
   or new.rematch_requested_by is distinct from old.rematch_requested_by
   or new.rematch_game_id is distinct from old.rematch_game_id then raise exception 'Standard championship game only'; end if;
  -- Existing ordinary-game deadline worker cancels absent players. Preserve
  -- tournament-style forfeit instead, without enabling its draw conversion.
  if not old.is_championship_title and old.status='active' and new.status='cancelled' and old.clock_started_at is not null then
   if old.white_first_move_at is null and old.clock_started_at<=clock_timestamp()-interval '20 seconds' then
    new.status:='completed';new.result:='0-1';new.winner_id:=old.black_id;
   elsif old.white_first_move_at is not null and old.black_first_move_at is null and old.white_first_move_at<=clock_timestamp()-interval '20 seconds' then
    new.status:='completed';new.result:='1-0';new.winner_id:=old.white_id;
   end if;
  end if;
 elsif new.status='active' and old.status is distinct from 'active' then
  perform pg_advisory_xact_lock(72941026);
  if kf_wc.window_locked() then raise exception 'Championship Night'; end if;
 end if;
 return new;
end $$;
create trigger kf_wc_guard_game before insert or update on public.kf_games for each row execute function kf_wc.guard_game();

-- Keep the existing quick-play queue from accepting requests during the
-- reserved window, including queue upserts from older Android clients.
create function kf_wc.guard_queue() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.status='waiting' and kf_wc.window_locked() then
  raise exception 'Championship Night: matchmaking temporarily suspended';
 end if;
 return new;
end $$;
create trigger kf_wc_guard_queue before insert or update on public.kf_match_queue for each row execute function kf_wc.guard_queue();

-- Title series: 5+0, alternate colors, up to 5 games, alternating 2- and 5-minute breaks.
-- The incumbent keeps the belt if the final score is tied, as proposed.
create function kf_wc.record_title_result(p_game uuid) returns void
language plpgsql set search_path='' as $$
declare cid uuid; sid uuid; s kf_wc.series%rowtype; g public.kf_games%rowtype;
 a_score numeric; b_score numeric; games_done integer; w uuid; resolved text; previous uuid;
begin
 select x.series_id,y.cycle_id into sid,cid from kf_wc.series_games x join kf_wc.series y on y.id=x.series_id
 where x.game_id=p_game and y.stage='title';
 if sid is null then return; end if;
 select champion into previous from kf_wc.cycles where id=cid and status='live' for update;
 if not found then return; end if;
 select * into s from kf_wc.series where id=sid for update;
 if s.status<>'active' then return; end if;
 select * into g from public.kf_games where id=p_game and status='completed' and is_championship;
 if not found then return; end if;
 if g.result='1/2-1/2' and g.winner_id is null then resolved:='draw';
 elsif g.result='1-0' and g.winner_id=g.white_id then resolved:='white';
 elsif g.result='0-1' and g.winner_id=g.black_id then resolved:='black';
 else raise exception 'Invalid title result'; end if;
 update kf_wc.series_games set result=resolved,finished_at=coalesce(g.completed_at,clock_timestamp())
 where game_id=p_game and result is null and white_id=g.white_id and black_id=g.black_id;
 if not found then return; end if;
 select coalesce(sum(case when result='draw' then 0.5 when (result='white' and white_id=s.player_a) or (result='black' and black_id=s.player_a) then 1 else 0 end),0),
 coalesce(sum(case when result='draw' then 0.5 when (result='white' and white_id=s.player_b) or (result='black' and black_id=s.player_b) then 1 else 0 end),0),
 count(*) filter(where result is not null) into a_score,b_score,games_done
 from kf_wc.series_games where series_id=s.id;
 if abs(a_score-b_score)>5-games_done or games_done=5 then
  w:=case when a_score>b_score then s.player_a when b_score>a_score then s.player_b else previous end;
  if w is null then raise exception 'First champion rule not configured'; end if;
  update kf_wc.series set status='completed',winner=w where id=s.id;
  update kf_wc.belt set holder=w,updated_at=now() where singleton;
  insert into kf_wc.belt_history(cycle_id,previous_holder,new_holder) values(cid,previous,w);
  update kf_wc.cycles set status='completed' where id=cid;
 else
  -- Count the prescribed break from the actual board finish, not from audit completion.
  -- Audit approval remains mandatory before the next game may be created.
  update kf_wc.series set status='ready',ready_at=coalesce(g.completed_at,clock_timestamp())+case when games_done%2=1 then interval '2 minutes' else interval '5 minutes' end where id=s.id;
 end if;
end $$;

-- Existing completed-game trigger remains intact, including ordinary Crowns.
-- This additional trigger advances championship series only.
create function kf_wc.on_game_end() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.status='cancelled' then
  -- Unexpected cancellation requires review; never invent a winner.
  perform 1 from kf_wc.cycles c join kf_wc.series s on s.cycle_id=c.id join kf_wc.series_games x on x.series_id=s.id
   where x.game_id=new.id for update of c;
  update kf_wc.series set status='tie_pending'
  where id=(select series_id from kf_wc.series_games where game_id=new.id) and status='active';
 end if;
 return new;
end $$;
create trigger kf_wc_on_game_end after update of status on public.kf_games
for each row when(new.is_championship and old.status is distinct from new.status and new.status in ('completed','cancelled'))
execute function kf_wc.on_game_end();

-- Scheduled title event opens at its server timestamp. No other active
-- game is terminated to make room. The scheduler retries when drained.
create function kf_wc.open_title_if_due() returns void
language plpgsql set search_path='' as $$
declare c kf_wc.cycles%rowtype;
begin
 select * into c from kf_wc.cycles where status='scheduled' and starts_at<=clock_timestamp() for update;
 if not found then return; end if;
 -- A reservation that expired before any board was started must not stay
 -- permanently due or start unexpectedly after a server outage.
 if c.starts_at+interval '75 minutes'<=clock_timestamp() then
  update kf_wc.cycles set status='challenger_ready',starts_at=null where id=c.id;
  return;
 end if;
 if exists(select 1 from public.kf_games where status='active') then return; end if;
 if c.champion is null or c.challenger is null then return; end if;
 insert into kf_wc.series(cycle_id,stage,round_no,match_no,player_a,player_b,best_of,status,ready_at)
 values(c.id,'title',1,1,c.champion,c.challenger,5,'ready',clock_timestamp());
 update kf_wc.cycles set status='live' where id=c.id;
end $$;

-- Internal scheduler or authenticated participant wrapper uses this function. The private
-- mapping and cycle/series locks make retries safe. No client sets a result.
create function kf_wc.create_or_recover_game(p_series uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare c kf_wc.cycles%rowtype; s kf_wc.series%rowtype; cid uuid; n integer;
 gid uuid; a uuid; b uuid; w uuid; k uuid; wp jsonb; bp jsonb;
begin
 perform pg_advisory_xact_lock(72941026);
 select cycle_id into cid from kf_wc.series where id=p_series;
 if cid is null then raise exception 'Series not accessible'; end if;
 select * into c from kf_wc.cycles where id=cid for update;
 select * into s from kf_wc.series where id=p_series for update;
 if not found or s.player_b is null then raise exception 'No playable match'; end if;
 if s.stage='contender' and (c.status<>'contenders' or kf_wc.window_locked()) then raise exception 'Contenders not active'; end if;
 if s.stage='title' and c.status<>'live' then raise exception 'Title not live'; end if;
 if s.status='active' then
  select game_id into gid from kf_wc.series_games where series_id=s.id and result is null order by game_no desc limit 1;
  if gid is not null and exists(select 1 from public.kf_games where id=gid and status='active') then return gid; end if;
  raise exception 'Awaiting result';
 end if;
 if s.status<>'ready' or s.ready_at>clock_timestamp() then raise exception 'Next game not ready'; end if;
 select coalesce(max(game_no),0)+1 into n from kf_wc.series_games where series_id=s.id;
 if n>s.best_of then raise exception 'Series already complete'; end if;
 a:=s.player_a;b:=s.player_b;
 if n=1 then w:=case when random()<0.5 then a else b end;
 else select black_id into w from kf_wc.series_games where series_id=s.id and game_no=n-1; end if;
 k:=case when w=a then b else a end;
 wp:=kf_wc.player(w);bp:=kf_wc.player(k);gid:=gen_random_uuid();
 insert into kf_wc.series_games(series_id,game_no,game_id,white_id,black_id) values(s.id,n,gid,w,k);
 insert into public.kf_games(id,white_id,black_id,white_username,black_username,white_avatar,black_avatar,
 fen,pgn,turn,status,white_time_left,black_time_left,is_championship,is_championship_title,is_tournament,is_roulette,is_bloodblade,clock_started_at)
 values(gid,w,k,wp->>'name',bp->>'name',wp->>'avatar',bp->>'avatar',
 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','','w','active',300,300,true,s.stage='title',false,false,false,case when s.stage='title' then clock_timestamp() else null end);
 update kf_wc.series set status='active' where id=s.id;
 return gid;
end $$;

-- Participants may recover their own games; only the private scheduler starts title boards.
create function public.kf_wc_join_series(p_series uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare s kf_wc.series%rowtype;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 select * into s from kf_wc.series where id=p_series and auth.uid() in (player_a,player_b);
 if not found then raise exception 'Series not accessible'; end if;
 if s.stage='title' and s.status<>'active' then raise exception 'Waiting for server start'; end if;
 return kf_wc.create_or_recover_game(p_series);
end $$;

-- Series progression follows the board result without waiting for audit review.
-- Retain an explicit series sanction independently of individual board scores.
-- The disqualification field is declared in staging-foundation.sql.
create table kf_wc.audit_decisions (
 job_id bigint primary key,
 game_id uuid not null,
 player_id uuid not null,
 verdict text not null check(verdict in ('clear','confirm')),
 decided_by uuid not null,
 decided_at timestamptz not null default now()
);
alter table kf_wc.audit_decisions enable row level security;
revoke all on kf_wc.audit_decisions from public,anon,authenticated;

-- Only the existing audit worker's incontrovertible verdicts auto-sanction.
-- Clock alerts and ambiguous chess reports require the owner's decision.
create function kf_wc.audit_confirmed(p_status text,p_detail text)
returns boolean language sql immutable set search_path='' as $$
 select coalesce(p_status='flagged' and p_detail in
 ('Move illegal from authoritative previous FEN','Verified session belongs to another player',
 'Session expired before move reached server','Verified player was not owner of the move turn',
 'Player account was deleted before the move'),false)
$$;

create function kf_wc.audit_evidence(p_game uuid)
returns table(job_id bigint,player_id uuid,move_status text,clock_status text,detail text,confirmed boolean,pending boolean,review boolean)
language sql stable set search_path='' as $$
 select j.id,j.player_id,j.status,j.clock_audit_status,j.detail,
 kf_wc.audit_confirmed(j.status,j.detail) or coalesce(d.verdict='confirm',false),
 (j.status in ('pending','processing') or (j.clock_snapshot is not null and j.clock_audit_status in ('pending','processing'))),
 ((j.status in ('flagged','review') or j.clock_audit_status='flagged')
 and not kf_wc.audit_confirmed(j.status,j.detail) and d.job_id is null)
 from kf_audit.move_jobs j left join kf_wc.audit_decisions d on d.job_id=j.id
 where j.game_id=p_game
$$;

-- Decisions remain available during the board and during intermissions.
create table kf_wc.series_sanctions (
 series_id uuid primary key references kf_wc.series(id),
 player_id uuid not null references auth.users(id),
 reason text not null,
 decided_by uuid references auth.users(id),
 decided_at timestamptz not null default clock_timestamp()
);
alter table kf_wc.series_sanctions enable row level security;
revoke all on kf_wc.series_sanctions from public,anon,authenticated;

create function kf_wc.finish_disqualification(p_series uuid,p_loser uuid,p_reason text,p_admin uuid)
returns boolean language plpgsql set search_path='' as $$
declare cid uuid; s kf_wc.series%rowtype; c kf_wc.cycles%rowtype; victor uuid;
begin
 perform pg_advisory_xact_lock(72941026);
 select cycle_id into cid from kf_wc.series where id=p_series;
 if cid is null then return false; end if;
 select * into c from kf_wc.cycles where id=cid for update;
 select * into s from kf_wc.series where id=p_series for update;
 if s.status not in ('active','ready') or c.status not in ('contenders','live') or s.player_b is null
 or p_loser is null or p_loser not in (s.player_a,s.player_b) then return false; end if;
 victor:=case when p_loser=s.player_a then s.player_b else s.player_a end;
 insert into kf_wc.series_sanctions(series_id,player_id,reason,decided_by)
 values(s.id,p_loser,left(p_reason,500),p_admin);
 -- End the currently playing board immediately; no next board is generated.
 update public.kf_games g set status='completed',winner_id=victor,
 result=case when g.white_id=victor then '1-0' else '0-1' end,
 completed_at=clock_timestamp(),updated_at=clock_timestamp()
 from kf_wc.series_games x where x.series_id=s.id and x.game_id=g.id and g.status='active';
 -- Retain the actual results of earlier boards. Do not invent unplayed games.
 update kf_wc.series_games x set result=case g.result when '1-0' then 'white' when '0-1' then 'black' when '1/2-1/2' then 'draw' end,
 finished_at=coalesce(g.completed_at,clock_timestamp()) from public.kf_games g
 where x.series_id=s.id and x.game_id=g.id and x.result is null and g.status='completed';
 update kf_wc.series set status='completed',winner=victor,disqualified_player=p_loser where id=s.id;
 if s.stage='contender' then
  perform kf_wc.advance_round(cid,s.round_no);
 else
  update kf_wc.belt set holder=victor,updated_at=clock_timestamp() where singleton;
  insert into kf_wc.belt_history(cycle_id,previous_holder,new_holder) values(cid,c.champion,victor);
  update kf_wc.cycles set status='completed' where id=cid;
 end if;
 return true;
end $$;

create function public.kf_wc_disqualify(p_series uuid,p_player uuid,p_reason text) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 perform public.kf_admin_list_features();
 if p_reason is null or length(btrim(p_reason))=0 or length(p_reason)>500 then raise exception 'Reason required (max 500 characters)'; end if;
 if not kf_wc.finish_disqualification(p_series,p_player,btrim(p_reason),auth.uid()) then
  raise exception 'Series no longer in progress or player not eligible';
 end if;
 return true;
end $$;

create function public.kf_wc_review_queue() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 perform public.kf_admin_list_features();
 return coalesce((select jsonb_agg(jsonb_build_object('job_id',a.job_id::text,'series_id',s.id,
 'player',kf_wc.player(a.player_id),'detail',a.detail,'move_status',a.move_status,'clock_status',a.clock_status,
 'game_number',x.game_no,'series_status',s.status)
 order by a.job_id)
 from kf_wc.series_games x join kf_wc.series s on s.id=x.series_id
 join kf_wc.cycles c on c.id=s.cycle_id
 cross join lateral kf_wc.audit_evidence(x.game_id) a
 where s.status in ('active','ready') and c.status in ('contenders','live') and a.review),'[]'::jsonb);
end $$;

create function public.kf_wc_decide_audit(p_job_id bigint,p_confirm boolean) returns boolean
language plpgsql security definer set search_path='' as $$
declare j record;
begin
 perform public.kf_admin_list_features();
 if p_confirm is null then raise exception 'Decision required'; end if;
 perform pg_advisory_xact_lock(72941026);
 select x.game_id,a.player_id,s.id series_id into j
 from kf_wc.series_games x join kf_wc.series s on s.id=x.series_id
 join kf_wc.cycles c on c.id=s.cycle_id
 cross join lateral kf_wc.audit_evidence(x.game_id) a
 where a.job_id=p_job_id and a.review and s.status in ('active','ready')
 and c.status in ('contenders','live') and a.player_id in (s.player_a,s.player_b);
 if not found then raise exception 'No unresolved review in an ongoing series'; end if;
 insert into kf_wc.audit_decisions(job_id,game_id,player_id,verdict,decided_by)
 values(p_job_id,j.game_id,j.player_id,case when p_confirm then 'confirm' else 'clear' end,auth.uid());
 if p_confirm then
  if not kf_wc.finish_disqualification(j.series_id,j.player_id,'Admin-confirmed audit report #'||p_job_id,auth.uid()) then
   raise exception 'Series no longer in progress';
  end if;
 end if;
 return true;
end $$;

-- Pending or suspicious reports never delay normal championship progression.
create function kf_wc.audited_results() returns setof uuid
language sql stable set search_path='' as $$
 select g.id from kf_wc.series_games x
 join kf_wc.series s on s.id=x.series_id
 join kf_wc.cycles c on c.id=s.cycle_id
 join public.kf_games g on g.id=x.game_id
 where x.result is null and s.status='active' and c.status in ('contenders','live')
 and g.status='completed' and g.is_championship
$$;

-- Check all boards in an ongoing series, including boards already finished.
create function kf_wc.confirmed_series() returns setof uuid
language sql stable set search_path='' as $$
 select s.id from kf_wc.series s join kf_wc.cycles c on c.id=s.cycle_id
 where s.status in ('active','ready') and c.status in ('contenders','live') and s.player_b is not null
 and exists(select 1 from kf_wc.series_games x cross join lateral kf_wc.audit_evidence(x.game_id) a
 where x.series_id=s.id and a.confirmed and a.player_id in (s.player_a,s.player_b))
$$;

create function kf_wc.apply_series_sanction(p_series uuid) returns boolean
language plpgsql set search_path='' as $$
declare offenders uuid[]; s kf_wc.series%rowtype;
begin
 select * into s from kf_wc.series where id=p_series;
 if not found or s.status not in ('active','ready') then return false; end if;
 select array_agg(distinct a.player_id) into offenders
 from kf_wc.series_games x cross join lateral kf_wc.audit_evidence(x.game_id) a
 where x.series_id=s.id and a.confirmed and a.player_id in (s.player_a,s.player_b);
 if coalesce(cardinality(offenders),0)=0 then return false; end if;
 if cardinality(offenders)>1 then
  -- Two confirmed offenders: no automatic winner. Escalate to the owner.
  update kf_wc.series set status='tie_pending' where id=s.id;
  return true;
 end if;
 return kf_wc.finish_disqualification(s.id,offenders[1],'Confirmed server audit',null);
end $$;
revoke all on function public.kf_wc_review_queue(),public.kf_wc_decide_audit(bigint,boolean),public.kf_wc_disqualify(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.kf_wc_review_queue(),public.kf_wc_decide_audit(bigint,boolean),public.kf_wc_disqualify(uuid,uuid,text) to authenticated;

-- Server scheduler entry point; no public access.
create function public.kf_wc_tick() returns void
language plpgsql security definer set search_path='' as $$
declare sid uuid; gid uuid;
begin
 -- An idle installation needs just one indexed cycle lookup, not an audit scan.
 if not exists(select 1 from kf_wc.cycles where status not in ('completed','cancelled')) then return; end if;
 -- Do not take the global matchmaking lock on idle ticks.
 if not exists(select 1 from kf_wc.cycles where status='registration' and registration_closes_at<=clock_timestamp())
 and not exists(select 1 from kf_wc.cycles where status='scheduled' and starts_at<=clock_timestamp())
 and not exists(select 1 from kf_wc.series s join kf_wc.cycles c on c.id=s.cycle_id
 where c.status='live' and s.stage='title' and s.status='ready' and s.ready_at<=clock_timestamp())
 and not exists(select 1 from kf_wc.audited_results())
 and not exists(select 1 from kf_wc.confirmed_series()) then return; end if;
 if not pg_try_advisory_xact_lock(72941026) then return; end if;
 perform kf_wc.start_due_contenders();
 for sid in select * from kf_wc.confirmed_series() loop
  perform kf_wc.apply_series_sanction(sid);
 end loop;
 for gid in select * from kf_wc.audited_results() loop
  perform kf_wc.record_contender_result(gid);
  perform kf_wc.record_title_result(gid);
 end loop;
 perform kf_wc.open_title_if_due();
 select s.id into sid from kf_wc.series s join kf_wc.cycles c on c.id=s.cycle_id
 where c.status='live' and s.stage='title' and s.status='ready' and s.ready_at<=clock_timestamp() limit 1;
 if sid is not null then perform kf_wc.create_or_recover_game(sid); end if;
end $$;
revoke all on all functions in schema kf_wc from public,anon,authenticated;
revoke all on function public.kf_wc_join_series(uuid),public.kf_wc_tick() from public,anon,authenticated;
grant execute on function public.kf_wc_join_series(uuid) to authenticated;
grant execute on function public.kf_wc_tick() to service_role;
commit;
