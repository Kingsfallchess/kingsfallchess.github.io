-- Install after league-blackout.sql, before activate-scheduler.sql.
-- Ordinary tournament scheduling and championship reservations share one lock.
begin;

create function kf_wc.regular_tournament_blocked() returns boolean
language sql volatile set search_path='' as $$
 select exists(select 1 from kf_wc.cycles c
 where c.status in ('scheduled','live','completed') and c.starts_at is not null
 and clock_timestamp() >= c.starts_at-interval '15 minutes'
 and (clock_timestamp() < c.starts_at+interval '75 minutes' or c.status='live'))
$$;

-- Preserve the ordinary 8-hour cadence unless its next start is reserved.
-- Half-open interval: the end of the reservation is a legal start.
create function kf_wc.next_regular_tournament_time(p_time timestamptz) returns timestamptz
language plpgsql stable set search_path='' as $$
declare candidate timestamptz:=p_time; next_time timestamptz;
begin
 loop
  select max(c.starts_at+interval '75 minutes') into next_time
  from kf_wc.cycles c where c.status in ('scheduled','live','completed')
  and c.starts_at is not null and candidate>=c.starts_at-interval '15 minutes'
  and candidate<c.starts_at+interval '75 minutes';
  if next_time is null then return candidate; end if;
  candidate:=next_time;
 end loop;
end $$;

create or replace function public.kf_wc_schedule(p_starts_at timestamptz) returns boolean
language plpgsql security definer set search_path='' as $$
declare cid uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 if p_starts_at is null or p_starts_at<now()+interval '48 hours' then raise exception 'Choose a future start with at least 48 hours notice'; end if;
 perform pg_advisory_xact_lock(72941027);
 select id into cid from kf_wc.cycles where status in ('challenger_ready','scheduled') and champion is not null and challenger is not null for update;
 if cid is null then raise exception 'No official challenger and champion'; end if;
 if exists(select 1 from kf_league.fixtures where starts < p_starts_at+interval '75 minutes' and starts+interval '15 minutes' > p_starts_at-interval '15 minutes' and state not in ('completed','cancelled'))
 or exists(select 1 from public.kf_tournaments where scheduled_at >= p_starts_at-interval '15 minutes' and scheduled_at < p_starts_at+interval '75 minutes' and status not in ('completed','cancelled'))
 then raise exception 'Conflicting league or tournament fixture'; end if;
 update kf_wc.cycles set starts_at=p_starts_at,status='scheduled' where id=cid;
 return true;
end $$;

CREATE OR REPLACE FUNCTION public.kf_get_next_tournament()
 RETURNS kf_tournaments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  t public.kf_tournaments;
  v_next_time timestamptz;
  v_last_time timestamptz;
BEGIN
  -- Serialize tournament creation so concurrent callers reuse one tournament.
  PERFORM pg_advisory_xact_lock(72941027);

  SELECT * INTO t
  FROM public.kf_tournaments
  WHERE status IN ('registration', 'active')
  ORDER BY created_at DESC
  LIMIT 1;

  IF FOUND THEN
    RETURN t;
  END IF;

  SELECT MAX(scheduled_at) INTO v_last_time
  FROM public.kf_tournaments;

  IF v_last_time IS NULL THEN
    v_next_time := now() + interval '8 hours';
  ELSE
    v_next_time := v_last_time + interval '8 hours';
    IF v_next_time < now() + interval '1 hour' THEN
      v_next_time := now() + interval '8 hours';
    END IF;
  END IF;

  v_next_time := kf_wc.next_regular_tournament_time(v_next_time);

  INSERT INTO public.kf_tournaments (status, scheduled_at, bracket_size, created_at)
  VALUES ('registration', v_next_time, 8, now())
  RETURNING * INTO t;

  RETURN t;
END;
$function$;

CREATE OR REPLACE FUNCTION public.kf_start_tournament(p_tournament_id uuid)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'pg_temp'
AS $function$
DECLARE
  t public.kf_tournaments%ROWTYPE;
  cnt integer;
  idx integer := 0;
  match_idx integer := 0;
  players jsonb;
  p1 jsonb;
  p2 jsonb;
BEGIN
  PERFORM pg_advisory_xact_lock(72941027);
  IF kf_wc.regular_tournament_blocked() THEN
    RAISE EXCEPTION 'World Championship: tournament start temporarily suspended';
  END IF;
  SELECT *
  INTO t
  FROM public.kf_tournaments
  WHERE id = p_tournament_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Tournament not found';
  END IF;

  IF t.status <> 'registration' THEN
    RAISE EXCEPTION 'Tournament already started';
  END IF;

  SELECT count(*)
  INTO cnt
  FROM public.kf_tournament_entries
  WHERE tournament_id = p_tournament_id;

  IF cnt < 2 THEN
    RAISE EXCEPTION 'Need at least 2 players';
  END IF;

  SELECT jsonb_agg(
    jsonb_build_object(
      'id', user_id,
      'username', username,
      'avatar', avatar_url
    )
    ORDER BY random()
  )
  INTO players
  FROM public.kf_tournament_entries
  WHERE tournament_id = p_tournament_id;

  UPDATE public.kf_tournaments
  SET status = 'active',
      started_at = now(),
      completed_at = NULL,
      bracket_size = cnt,
      winner_id = NULL,
      winner_username = NULL,
      winner_avatar = NULL
  WHERE id = p_tournament_id;

  DELETE FROM public.kf_tournament_matches
  WHERE tournament_id = p_tournament_id;

  UPDATE public.kf_tournament_entries
  SET eliminated_at = NULL,
      eliminated_round = NULL
  WHERE tournament_id = p_tournament_id;

  WHILE idx < cnt LOOP
    p1 := players -> idx;
    p2 := players -> (idx + 1);

    INSERT INTO public.kf_tournament_matches (
      tournament_id,
      round,
      match_index,
      player1_id,
      player1_username,
      player1_avatar,
      player2_id,
      player2_username,
      player2_avatar,
      status,
      winner_id
    )
    VALUES (
      p_tournament_id,
      1,
      match_idx,
      (p1->>'id')::uuid,
      p1->>'username',
      p1->>'avatar',
      CASE WHEN idx + 1 < cnt THEN (p2->>'id')::uuid ELSE NULL END,
      CASE WHEN idx + 1 < cnt THEN p2->>'username' ELSE NULL END,
      CASE WHEN idx + 1 < cnt THEN p2->>'avatar' ELSE NULL END,
      CASE WHEN idx + 1 < cnt THEN 'pending' ELSE 'completed' END,
      CASE WHEN idx + 1 < cnt THEN NULL ELSE (p1->>'id')::uuid END
    );

    idx := idx + 2;
    match_idx := match_idx + 1;
  END LOOP;

  RETURN json_build_object(
    'ok', true,
    'players', cnt,
    'first_round_matches', cnt / 2,
    'bye_count', cnt % 2
  );
END;
$function$;

-- Cron must not cancel registrations or consume entries during the blackout.
-- Retry on its existing 10-second cadence when the window has closed.
CREATE OR REPLACE FUNCTION public.kf_auto_start_tournament()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=''
AS $$
declare v_tourn record; v_player_count int;
begin
 perform pg_advisory_xact_lock(72941027);
 if kf_wc.regular_tournament_blocked() then return; end if;
 for v_tourn in select id from public.kf_tournaments
   where status='registration' and scheduled_at<=now() order by scheduled_at for update
 loop
  if kf_wc.regular_tournament_blocked() then return; end if;
  select count(*) into v_player_count from public.kf_tournament_entries where tournament_id=v_tourn.id;
  if v_player_count>=2 then
   perform public.kf_start_tournament(v_tourn.id);
  else
   update public.kf_tournaments set status='cancelled' where id=v_tourn.id;
   delete from public.kf_tournament_entries where tournament_id=v_tourn.id;
  end if;
 end loop;
end $$;

-- Final gate for alternate/direct database writers, not merely the UI.
create function kf_wc.guard_regular_tournament() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if tg_op='INSERT' then
  perform pg_advisory_xact_lock(72941027);
  if new.status='registration' then
   new.scheduled_at:=kf_wc.next_regular_tournament_time(new.scheduled_at);
  elsif new.status='active' and kf_wc.regular_tournament_blocked() then
   raise exception 'World Championship: tournament start temporarily suspended';
  end if;
 elsif new.status='active' and old.status is distinct from 'active' then
  perform pg_advisory_xact_lock(72941027);
  if kf_wc.regular_tournament_blocked() then
   raise exception 'World Championship: tournament start temporarily suspended';
  end if;
 elsif new.status='registration' and new.scheduled_at is distinct from old.scheduled_at then
  perform pg_advisory_xact_lock(72941027);
  new.scheduled_at:=kf_wc.next_regular_tournament_time(new.scheduled_at);
 end if;
 return new;
end $$;
create trigger kf_wc_guard_regular_tournament
before insert or update of status,scheduled_at on public.kf_tournaments
for each row execute function kf_wc.guard_regular_tournament();
revoke all on function kf_wc.regular_tournament_blocked(),kf_wc.next_regular_tournament_time(timestamptz),kf_wc.guard_regular_tournament() from public,anon,authenticated;
commit;
