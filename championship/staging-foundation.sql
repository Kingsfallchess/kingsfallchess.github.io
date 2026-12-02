
-- World Championship: isolated staging foundation. Do not deploy until the
-- existing game, league, tournament and audit integration has been tested.
begin;
create schema kf_wc;
revoke all on schema kf_wc from public, anon, authenticated;
create table kf_wc.belt (
 singleton boolean primary key default true check(singleton),
 holder uuid references auth.users(id) on delete set null,
 updated_at timestamptz not null default now()
);
-- Founding champion explicitly designated by the project owner.
-- Resolve the verified account, fail closed if it no longer exists.
do $$
begin
 if not exists(select 1 from auth.users where id='cc80cc38-f476-4edd-8efc-45e2722f3c4f'::uuid and deleted_at is null and is_anonymous is not true) then
  raise exception 'Founding champion account missing';
 end if;
 insert into kf_wc.belt(singleton,holder) values(true,'cc80cc38-f476-4edd-8efc-45e2722f3c4f'::uuid);
end $$;
create table kf_wc.cycles (
 id uuid primary key default gen_random_uuid(),
 status text not null default 'registration' check(status in ('registration','contenders','challenger_ready','scheduled','live','completed','cancelled')),
 champion uuid references auth.users(id),
 challenger uuid references auth.users(id),
 starts_at timestamptz,
 created_at timestamptz not null default clock_timestamp(),
 registration_closes_at timestamptz not null default (clock_timestamp()+interval '48 hours'),
 check(champion is null or challenger is null or champion<>challenger)
);
create unique index wc_one_open_cycle on kf_wc.cycles ((true)) where status not in ('completed','cancelled');
create table kf_wc.eligible (
 cycle_id uuid references kf_wc.cycles(id) on delete cascade,
 player_id uuid references auth.users(id),
 seed integer not null check(seed between 1 and 50),
 overall bigint not null,
 registered_at timestamptz,
 primary key(cycle_id,player_id),unique(cycle_id,seed)
);
create table kf_wc.series (
 id uuid primary key default gen_random_uuid(),
 cycle_id uuid not null references kf_wc.cycles(id),
 stage text not null check(stage in ('contender','title')),
 round_no integer not null check(round_no>0),
 match_no integer not null check(match_no>0),
 player_a uuid references auth.users(id),
 player_b uuid references auth.users(id),
 best_of integer not null,
 status text not null default 'waiting' check(status in ('waiting','ready','active','completed','tie_pending')),
 winner uuid references auth.users(id),
 disqualified_player uuid references auth.users(id),
 ready_at timestamptz,
 unique(cycle_id,stage,round_no,match_no),
 check((stage='contender' and best_of=3) or (stage='title' and best_of=5)),
 check(player_a is null or player_b is null or player_a<>player_b),
 check(winner is null or winner=player_a or winner=player_b),
 constraint wc_disqualified_is_participant check(disqualified_player is null or disqualified_player in (player_a,player_b))
);
create table kf_wc.series_games (
 series_id uuid not null references kf_wc.series(id),
 game_no integer not null check(game_no between 1 and 5),
 game_id uuid not null unique,
 white_id uuid not null references auth.users(id),
 black_id uuid not null references auth.users(id),
 result text check(result in ('white','black','draw')),
 finished_at timestamptz,
 primary key(series_id,game_no),
 check(white_id<>black_id)
);
create table kf_wc.belt_history (
 cycle_id uuid primary key references kf_wc.cycles(id),
 previous_holder uuid references auth.users(id),
 new_holder uuid references auth.users(id),
 recorded_at timestamptz not null default now()
);
alter table kf_wc.belt enable row level security;
alter table kf_wc.cycles enable row level security;
alter table kf_wc.eligible enable row level security;
alter table kf_wc.series enable row level security;
alter table kf_wc.series_games enable row level security;
alter table kf_wc.belt_history enable row level security;
revoke all on all tables in schema kf_wc from public, anon, authenticated;

-- Admin authorization uses the existing checked Kingsfall admin RPC.
create function public.kf_wc_open_registration() returns uuid
language plpgsql security definer set search_path='' as $$
declare cid uuid; incumbent uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 select holder into incumbent from kf_wc.belt where singleton for update;
 insert into kf_wc.cycles(champion,created_at,registration_closes_at)
 select incumbent,t,t+interval '48 hours' from (select clock_timestamp() t) opened returning id into cid;
 insert into kf_wc.eligible(cycle_id,player_id,seed,overall)
 select cid, id, row_number() over(order by overall desc,id)::int,overall
 from (
  select u.id,coalesce(s.wins,0)::bigint+coalesce(s.bt_wins,0)+20::bigint*coalesce(s.tournament_wins,0) overall
  from auth.users u left join public.kf_player_stats s on s.user_id=u.id
  where u.deleted_at is null and u.is_anonymous is not true and u.id is distinct from incumbent
  order by overall desc,u.id limit 50
 ) ranked;
 return cid;
end $$;
create function public.kf_wc_register(p_join boolean) returns boolean
language plpgsql security definer set search_path='' as $$
declare cid uuid; closes timestamptz;
begin
 if auth.uid() is null or p_join is null then raise exception 'Invalid request'; end if;
 select id,registration_closes_at into cid,closes from kf_wc.cycles where status='registration' for update;
 if cid is null or clock_timestamp()>=closes then raise exception 'Registration closed'; end if;
 update kf_wc.eligible set registered_at=case when p_join then coalesce(registered_at,now()) else null end
 where cycle_id=cid and player_id=auth.uid();
 if not found then raise exception 'Not eligible'; end if;
 return p_join;
end $$;

-- Snapshot only display names/avatars, never emails or private account data.
create function kf_wc.player(p_id uuid) returns jsonb
language sql stable set search_path='' as $$
 select jsonb_build_object('id',id,'name',coalesce(nullif(raw_user_meta_data->>'username',''),'Player'),
 'avatar',nullif(raw_user_meta_data->>'avatar_url','')) from auth.users where id=p_id
$$;
revoke all on function kf_wc.player(uuid) from public, anon, authenticated;

create function public.kf_wc_state() returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_build_object('server_now',now(),'holder',kf_wc.player(b.holder),
 'last_result',(select jsonb_build_object('winner',kf_wc.player(s.winner),'disqualified',kf_wc.player(s.disqualified_player),'recorded_at',h.recorded_at) from kf_wc.belt_history h join kf_wc.series s on s.cycle_id=h.cycle_id and s.stage='title' order by h.recorded_at desc limit 1),
 'event',case when c.id is not null then jsonb_build_object('id',c.id,'status',c.status,
 'champion',kf_wc.player(c.champion),'challenger',kf_wc.player(c.challenger),'starts_at',c.starts_at,
 'registration_closes_at',c.registration_closes_at,
 'registered_count',(select count(*) from kf_wc.eligible e where e.cycle_id=c.id and e.registered_at is not null),
 'eligible',exists(select 1 from kf_wc.eligible e where e.cycle_id=c.id and e.player_id=auth.uid()),
 'registered',exists(select 1 from kf_wc.eligible e where e.cycle_id=c.id and e.player_id=auth.uid() and e.registered_at is not null),
 'series',coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'stage',s.stage,'round',s.round_no,'match',s.match_no,
 'a',kf_wc.player(s.player_a),'b',kf_wc.player(s.player_b),'status',s.status,'winner',s.winner,'best_of',s.best_of,'disqualified_player',s.disqualified_player,
 'awaiting_audit',s.status='active' and exists(select 1 from kf_wc.series_games sg join public.kf_games gg on gg.id=sg.game_id where sg.series_id=s.id and sg.result is null and gg.status='completed'),
 'ready_at',s.ready_at,'active_game_id',case when s.stage='title' and s.status='active' and auth.uid() in (s.player_a,s.player_b) then (select game_id from kf_wc.series_games where series_id=s.id and result is null and exists(select 1 from public.kf_games gg where gg.id=game_id and gg.status='active') order by game_no desc limit 1) else null end,
 'games',coalesce((select jsonb_agg(jsonb_build_object('number',g.game_no,'white',g.white_id,'black',g.black_id,'result',g.result) order by g.game_no) from kf_wc.series_games g where g.series_id=s.id),'[]'::jsonb)) order by s.stage,s.round_no,s.match_no)
 from kf_wc.series s where s.cycle_id=c.id),'[]'::jsonb)) else null end)
 from kf_wc.belt b left join lateral (select * from kf_wc.cycles where status not in ('completed','cancelled') order by created_at desc limit 1) c on true
 where b.singleton
$$;

-- Schedule only an officially resolved challenger. Guard against known
-- overlapping league and tournament reservations. Additional scheduling
-- gates must be installed before enabling championship play.
create function public.kf_wc_schedule(p_starts_at timestamptz) returns boolean
language plpgsql security definer set search_path='' as $$
declare cid uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 if p_starts_at is null or p_starts_at<now()+interval '48 hours' then raise exception 'Choose a future start with at least 48 hours notice'; end if;
 select id into cid from kf_wc.cycles where status in ('challenger_ready','scheduled') and champion is not null and challenger is not null for update;
 if cid is null then raise exception 'No official challenger and champion'; end if;
 if exists(select 1 from kf_league.fixtures where starts < p_starts_at+interval '75 minutes' and starts+interval '15 minutes' > p_starts_at-interval '15 minutes' and state not in ('completed','cancelled'))
 or exists(select 1 from public.kf_tournaments where scheduled_at between p_starts_at-interval '15 minutes' and p_starts_at+interval '75 minutes' and status not in ('completed','cancelled'))
 then raise exception 'Conflicting league or tournament fixture'; end if;
 update kf_wc.cycles set starts_at=p_starts_at,status='scheduled' where id=cid;
 return true;
end $$;
create function public.kf_wc_cancel() returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 update kf_wc.cycles set status='cancelled' where status in ('registration','challenger_ready','scheduled');
 return found;
end $$;
revoke all on function public.kf_wc_open_registration(),public.kf_wc_register(boolean),public.kf_wc_state(),public.kf_wc_schedule(timestamptz),public.kf_wc_cancel() from public,anon,authenticated;
grant execute on function public.kf_wc_state() to anon,authenticated;
grant execute on function public.kf_wc_open_registration(),public.kf_wc_register(boolean),public.kf_wc_schedule(timestamptz),public.kf_wc_cancel() to authenticated;
commit;
