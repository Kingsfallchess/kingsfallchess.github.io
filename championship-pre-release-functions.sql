-- Pre-release function definitions; rollback only before championship use.
begin;
select cron.unschedule(jobid) from cron.job where jobname='kf-wc-title-autostart';
drop trigger if exists kf_wc_guard_game on public.kf_games;
drop trigger if exists kf_wc_on_game_end on public.kf_games;
drop trigger if exists kf_wc_guard_queue on public.kf_match_queue;
drop trigger if exists kf_wc_watch_broadcast on public.kf_games;
drop trigger if exists kf_wc_guard_league_fixture on kf_league.fixtures;
drop policy if exists kf_wc_watch_receive on realtime.messages;
CREATE OR REPLACE FUNCTION kf_league.tick()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; f kf_league.fixtures; k uuid;
begin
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

CREATE OR REPLACE FUNCTION kf_league.valid_availability_window(starts_at timestamp with time zone, ends_at timestamp with time zone, earliest_start timestamp with time zone, latest_end timestamp with time zone)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
  select coalesce(
    isfinite(starts_at) and isfinite(ends_at)
    and starts_at >= earliest_start and ends_at <= latest_end
    and ends_at > starts_at
    and mod(extract(epoch from starts_at), 1800) = 0
    and mod(extract(epoch from ends_at), 1800) = 0,
    false
  )
$function$;

CREATE OR REPLACE FUNCTION public.kf_auto_start_tournament()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  v_tourn record;
    v_player_count int;
    BEGIN
      FOR v_tourn IN SELECT id FROM public.kf_tournaments WHERE status='registration' AND scheduled_at <= now() LOOP
          SELECT count(*) INTO v_player_count FROM public.kf_tournament_entries WHERE tournament_id=v_tourn.id;
              IF v_player_count >= 2 THEN
                    PERFORM public.kf_start_tournament(v_tourn.id);
                        ELSE
                              UPDATE public.kf_tournaments SET status='cancelled' WHERE id=v_tourn.id;
                                    DELETE FROM public.kf_tournament_entries WHERE tournament_id=v_tourn.id;
                                        END IF;
                                          END LOOP;
                                          END;
                                          $function$;

CREATE OR REPLACE FUNCTION public.kf_check_first_move_deadline()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public', 'auth', 'pg_temp'
AS $function$
DECLARE
  v_now timestamptz := clock_timestamp();
    v_anchor timestamptz;
    BEGIN
 IF current_setting('app.kf_validated_move_v2',true)='on' THEN
   IF OLD.pgn IS DISTINCT FROM NEW.pgn THEN
     IF OLD.turn='w' AND OLD.white_first_move_at IS NULL THEN NEW.white_first_move_at:=NEW.last_move_at; END IF;
     IF OLD.turn='b' AND OLD.black_first_move_at IS NULL THEN NEW.black_first_move_at:=NEW.last_move_at; END IF;
   END IF;
   RETURN NEW;
 END IF;
      IF current_setting('app.kf_roulette_opening', true) = 'on' THEN
          RETURN NEW;
            END IF;

              IF OLD.pgn IS NOT DISTINCT FROM NEW.pgn THEN
                  RETURN NEW;
                    END IF;

                      IF OLD.turn = 'w' AND OLD.white_first_move_at IS NULL THEN
                          IF auth.uid() IS DISTINCT FROM OLD.white_id THEN
                                RAISE EXCEPTION 'Only White can make this move';
                                    END IF;

                                        IF OLD.clock_started_at IS NULL OR v_now < OLD.clock_started_at THEN
                                              RAISE EXCEPTION 'The game ceremony has not finished';
                                                  END IF;

                                                      IF v_now >= OLD.clock_started_at + interval '20 seconds' THEN
                                                            RAISE EXCEPTION 'White first-move deadline expired';
                                                                END IF;

                                                                    NEW.white_first_move_at := NEW.last_move_at;
                                                                      END IF;

                                                                        IF OLD.turn = 'b' AND OLD.black_first_move_at IS NULL THEN
                                                                            IF auth.uid() IS DISTINCT FROM OLD.black_id THEN
                                                                                  RAISE EXCEPTION 'Only Black can make this move';
                                                                                      END IF;

                                                                                          v_anchor := OLD.last_move_at;

                                                                                              IF v_anchor IS NULL THEN
                                                                                                    RAISE EXCEPTION 'White has not made the first move';
                                                                                                        END IF;

                                                                                                            IF v_now >= v_anchor + interval '20 seconds' THEN
                                                                                                                  RAISE EXCEPTION 'Black first-move deadline expired';
                                                                                                                      END IF;

                                                                                                                          NEW.black_first_move_at := NEW.last_move_at;
                                                                                                                            END IF;

                                                                                                                              RETURN NEW;
                                                                                                                              END;
                                                                                                                              $function$;

CREATE OR REPLACE FUNCTION public.kf_commit_fast_move_v1(p_game_id uuid, p_player_id uuid, p_expected_fen text, p_expected_turn text, p_new_fen text, p_new_pgn text, p_last_move jsonb, p_new_turn text, p_status text, p_result text, p_winner_id uuid, p_move_received_at timestamp with time zone, p_request_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public', 'kf_audit', 'pg_temp'
AS $function$
DECLARE
 g public.kf_games%ROWTYPE;
 v_now timestamptz := clock_timestamp();
 v_anchor timestamptz;
 v_elapsed numeric(12,3);
 v_white numeric(12,3);
 v_black numeric(12,3);
 v_status text;
 v_result text;
 v_winner uuid;
 v_apply boolean;
 v_before_pgn text;
 v_before_white numeric(12,3);
 v_before_black numeric(12,3);
 v_native_mate boolean:=false;
 v_old_position_key text;
 v_new_position_key text;
 v_repetition_count integer:=0;
BEGIN
 IF p_game_id IS NULL OR p_player_id IS NULL OR p_request_id IS NULL
   OR p_expected_fen IS NULL OR p_new_fen IS NULL OR p_new_pgn IS NULL
   OR p_last_move IS NULL OR p_move_received_at IS NULL THEN
   RAISE EXCEPTION 'Missing move data';
 END IF;
 IF p_expected_turn NOT IN ('w','b') OR p_new_turn NOT IN ('w','b')
   OR p_expected_turn = p_new_turn THEN
   RAISE EXCEPTION 'Invalid turn transition';
 END IF;
 IF length(p_new_fen)>250 OR length(p_new_fen)<20 OR length(p_new_pgn)>80000
   OR jsonb_typeof(p_last_move)<>'object'
   OR COALESCE(p_last_move->>'from','') !~ '^[a-h][1-8]$'
   OR COALESCE(p_last_move->>'to','') !~ '^[a-h][1-8]$' THEN
   RAISE EXCEPTION 'Malformed move data';
 END IF;
 IF p_move_received_at > v_now + interval '1 second'
   OR p_move_received_at < v_now - interval '15 seconds' THEN
   RAISE EXCEPTION 'Invalid server receipt timestamp';
 END IF;
 SELECT * INTO g FROM public.kf_games WHERE id=p_game_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Game not found'; END IF;
 IF g.kf_last_validated_request=p_request_id THEN
  RETURN jsonb_build_object('status',g.status,'result',g.result,
   'winner_id',g.winner_id,'white_time_left',g.white_time_left,
   'black_time_left',g.black_time_left,'last_move_at',g.last_move_at,
   'clock_started_at',g.clock_started_at,'duplicate',true,
   'server_received_at',g.last_move_at);
 END IF;
 IF g.status<>'active' OR g.fen IS DISTINCT FROM p_expected_fen
   OR g.turn IS DISTINCT FROM p_expected_turn THEN
   RAISE EXCEPTION 'Stale game position';
 END IF;
 -- Server checks FEN counters, castling rights and en-passant metadata.
 -- Otherwise a console could forge the halfmove count and force a draw.
 IF NOT kf_chess_lab.fen_metadata_guard_v1(g.fen,p_new_fen,p_last_move->>'from',p_last_move->>'to') THEN
   RAISE EXCEPTION 'Invalid chess FEN metadata' USING ERRCODE='22023';
 END IF;
 IF p_player_id IS DISTINCT FROM (CASE WHEN g.turn='w' THEN g.white_id ELSE g.black_id END) THEN
   RAISE EXCEPTION 'Not your turn';
 END IF;
 -- Keep account ban enforcement at commit time; allowing banned users
 -- to play on an old token would weaken the existing access-control policy.
 IF NOT EXISTS (SELECT 1 FROM auth.users u
   WHERE u.id=p_player_id AND u.deleted_at IS NULL
     AND (u.banned_until IS NULL OR u.banned_until<=p_move_received_at))
 THEN
   RAISE EXCEPTION 'Account is banned or unavailable';
 END IF;
 -- JWT signature and session claim were verified in the Edge handler.
 -- The live session record lookup is deferred to the background audit.
 IF length(COALESCE(p_last_move->>'kf_session_id',''))<>36 THEN
   RAISE EXCEPTION 'Missing verified session evidence';
 END IF;
 IF g.is_bloodblade AND ((g.turn='w' AND g.white_handicap IS NULL)
   OR (g.turn='b' AND g.black_handicap IS NULL)) THEN
   RAISE EXCEPTION 'Bloodblade sacrifice required';
 END IF;
 IF g.clock_started_at IS NULL OR p_move_received_at<g.clock_started_at THEN
   RAISE EXCEPTION 'Game clock has not started';
 END IF;
 IF g.turn='w' AND g.white_first_move_at IS NULL
   AND p_move_received_at>=g.clock_started_at+interval '20 seconds' THEN
   RAISE EXCEPTION 'White first-move deadline expired';
 END IF;
 IF g.turn='b' AND g.black_first_move_at IS NULL
   AND (g.last_move_at IS NULL OR p_move_received_at>=g.last_move_at+interval '20 seconds') THEN
   RAISE EXCEPTION 'Black first-move deadline expired';
 END IF;
 v_anchor:=GREATEST(COALESCE(g.last_move_at,g.clock_started_at),g.clock_started_at);
 IF p_move_received_at < v_anchor THEN RAISE EXCEPTION 'Invalid move timestamp order'; END IF;
 v_elapsed:=GREATEST(0,extract(epoch FROM (p_move_received_at-v_anchor)))::numeric;
 -- All moves have the same 300ms lag forgiveness.
 -- Charge at least 100ms on every committed move (no increment or extra
 -- deduction when a move already consumed 100ms or more after forgiveness).
 -- The legacy premove flag is intentionally ignored.
 v_elapsed:=GREATEST(0.100,v_elapsed-LEAST(v_elapsed,0.300));
 v_before_pgn:=g.pgn;
 v_white:=COALESCE(g.white_time_left,300);
 v_black:=COALESCE(g.black_time_left,300);
 v_before_white:=v_white;
 v_before_black:=v_black;
 v_status:=p_status;v_result:=p_result;v_winner:=p_winner_id;
 -- Native trusted checkmate verdict computed from the *actual submitted board*.
 -- A client-supplied result is never sufficient; this is evaluated in the
 -- same transaction for ordinary moves and queued premoves.
 IF v_status='active' AND kf_chess_lab.is_checkmate_v1(p_new_fen) THEN
   v_native_mate:=true;
   v_status:='completed';
   v_result:=CASE WHEN g.turn='w' THEN '1-0' ELSE '0-1' END;
   v_winner:=p_player_id;
 END IF;
 -- Server-derived stalemate: zero legal replies but no checkmate.
 IF v_status='active' AND kf_chess_lab.has_no_legal_moves_v1(p_new_fen) THEN
   v_status:='completed'; v_result:='1/2-1/2'; v_winner:=NULL;
   v_native_mate:=true; -- trusted native terminal verification flag
 END IF;
 IF g.turn='w' THEN
   v_white:=GREATEST(0,v_white-v_elapsed);
   IF v_white=0 THEN v_status:='completed';v_result:='0-1';v_winner:=g.black_id;END IF;
 ELSE
   v_black:=GREATEST(0,v_black-v_elapsed);
   IF v_black=0 THEN v_status:='completed';v_result:='1-0';v_winner:=g.white_id;END IF;
 END IF;
 -- Track only moves that can be committed. Server-owned position counts
 -- are immune to client-supplied PGN histories and false repetition claims.
 IF (g.turn='w' AND v_white>0) OR (g.turn='b' AND v_black>0) THEN
   v_old_position_key:=kf_chess_lab.position_key_v1(g.fen);
   v_new_position_key:=kf_chess_lab.position_key_v1(p_new_fen);
   IF v_old_position_key IS NULL OR v_new_position_key IS NULL THEN
     RAISE EXCEPTION 'Malformed chess position key' USING ERRCODE='22023';
   END IF;
   -- Seed the initial position when first seeing a game. Existing games
   -- are safely initialized from their current authoritative position.
   IF NOT EXISTS (SELECT 1 FROM kf_chess_lab.position_occurrences_v1
                  WHERE game_id=g.id LIMIT 1) THEN
     INSERT INTO kf_chess_lab.position_occurrences_v1(game_id,position_key,occurrences)
     VALUES (g.id,v_old_position_key,1)
     ON CONFLICT (game_id,position_key) DO NOTHING;
   END IF;
   INSERT INTO kf_chess_lab.position_occurrences_v1(game_id,position_key,occurrences)
   VALUES (g.id,v_new_position_key,1)
   ON CONFLICT (game_id,position_key) DO UPDATE SET
     occurrences=kf_chess_lab.position_occurrences_v1.occurrences+1
   RETURNING occurrences INTO v_repetition_count;
   -- Preserve Kingsfall's existing chess.js behaviour: automatic draw on
   -- threefold repetition, the 50-move rule or insufficient material.
   -- These also cover the FIDE automatic fivefold/75-move limits.
   IF v_status='active' AND (
       v_repetition_count>=3
       OR split_part(p_new_fen,' ',5)::integer>=100
       OR kf_chess_lab.insufficient_material_v1(p_new_fen)) THEN
     v_status:='completed'; v_result:='1/2-1/2'; v_winner:=NULL;
     v_native_mate:=true;
   END IF;
 END IF;
 IF v_status NOT IN ('active','completed')
   OR (v_status='active' AND (v_result IS NOT NULL OR v_winner IS NOT NULL))
   OR (v_status='completed' AND NOT (
      (v_result='1-0' AND v_winner=g.white_id) OR
      (v_result='0-1' AND v_winner=g.black_id) OR
      (v_result='1/2-1/2' AND v_winner IS NULL))) THEN
   RAISE EXCEPTION 'Invalid result and winner';
 END IF;
 -- Check ONLY terminal claims. Normal in-progress moves use the original fast path.
 -- Server-forced flag losses are exempt because they are independently clock-derived.
 IF v_status='completed' AND v_white>0 AND v_black>0
    AND NOT v_native_mate
    AND COALESCE(current_setting('kf.verified_terminal_move',true),'') <> 'on' THEN
   RAISE EXCEPTION 'Terminal result requires server verification';
 END IF;
 -- Reject any candidate move leaving the moving side's king attacked.
 -- No extra network request; run as part of the same server transaction.
 IF NOT public.kf_king_safe_after_v1(g.fen,p_new_fen) THEN
   RAISE EXCEPTION 'King remains in check after move' USING ERRCODE='22023';
 END IF;
 v_apply:=(g.turn='w' AND v_white>0) OR (g.turn='b' AND v_black>0);
 PERFORM set_config('app.kf_validated_move_v2','on',true);
 UPDATE public.kf_games SET
  fen=CASE WHEN v_apply THEN p_new_fen ELSE g.fen END,
  pgn=CASE WHEN v_apply THEN p_new_pgn ELSE g.pgn END,
  turn=CASE WHEN v_apply THEN p_new_turn ELSE g.turn END,
  last_move=CASE WHEN v_apply THEN (p_last_move - 'kf_session_id') ELSE g.last_move END,
  status=v_status,result=v_result,winner_id=v_winner,
  white_time_left=v_white,black_time_left=v_black,
  last_move_at=p_move_received_at,
  white_first_move_at=CASE WHEN v_apply AND g.turn='w'
     AND g.white_first_move_at IS NULL THEN p_move_received_at ELSE g.white_first_move_at END,
  black_first_move_at=CASE WHEN v_apply AND g.turn='b'
     AND g.black_first_move_at IS NULL THEN p_move_received_at ELSE g.black_first_move_at END,
  completed_at=CASE WHEN v_status='completed' THEN clock_timestamp() ELSE NULL END,
  updated_at=v_now,
  draw_offer_by=NULL,draw_offer_status=NULL,draw_offer_at=NULL,
  kf_last_validated_request=p_request_id
 WHERE id=p_game_id
 RETURNING * INTO g;
 IF v_apply THEN
  INSERT INTO kf_audit.move_jobs(
    game_id,player_id,before_fen,after_fen,before_pgn,after_pgn,move_data,status,clock_snapshot)
  VALUES(p_game_id,p_player_id,p_expected_fen,p_new_fen,
    v_before_pgn,p_new_pgn,
     jsonb_set(p_last_move,'{kf_server_received_at}',to_jsonb(p_move_received_at::text),true),
     'pending',jsonb_build_object(
      'before_white',v_before_white,'before_black',v_before_black,
      'after_white',g.white_time_left,'after_black',g.black_time_left,
      'moving_side',p_expected_turn,'server_received_at',p_move_received_at,
      'previous_move_at',v_anchor,'elapsed_charged',v_elapsed,
      'ply',((split_part(p_expected_fen,' ',6)::integer-1)*2+CASE WHEN p_expected_turn='b' THEN 2 ELSE 1 END)
     ));
 END IF;
 RETURN jsonb_build_object('status',g.status,'result',g.result,
   'winner_id',g.winner_id,'white_time_left',g.white_time_left,
   'black_time_left',g.black_time_left,'last_move_at',g.last_move_at,
   'clock_started_at',g.clock_started_at,
   'server_received_at',p_move_received_at,'server_completed_at',clock_timestamp());
END;$function$;

CREATE OR REPLACE FUNCTION public.kf_commit_validated_move_v2(p_game_id uuid, p_player_id uuid, p_expected_fen text, p_expected_turn text, p_new_fen text, p_new_pgn text, p_last_move jsonb, p_new_turn text, p_status text, p_result text, p_winner_id uuid, p_move_received_at timestamp with time zone, p_request_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'pg_temp'
AS $function$
DECLARE
 g public.kf_games%ROWTYPE;
 v_now timestamptz := clock_timestamp();
 v_anchor timestamptz;
 v_elapsed numeric(12,3);
 v_credit numeric(12,3);
 v_white numeric(12,3);
 v_black numeric(12,3);
 v_status text;
 v_result text;
 v_winner uuid;
BEGIN
 IF p_game_id IS NULL OR p_player_id IS NULL OR p_request_id IS NULL OR
 p_expected_fen IS NULL OR p_new_fen IS NULL OR p_new_pgn IS NULL OR p_last_move IS NULL OR
 p_move_received_at IS NULL THEN
   RAISE EXCEPTION 'Missing validated-move data';
 END IF;
 IF p_new_turn NOT IN ('w','b') OR p_expected_turn NOT IN ('w','b') OR p_new_turn=p_expected_turn THEN
   RAISE EXCEPTION 'Invalid turn transition';
 END IF;
 IF p_move_received_at > v_now + interval '1 second' OR p_move_received_at < v_now - interval '15 seconds' THEN
   RAISE EXCEPTION 'Invalid server receipt timestamp';
 END IF;
 SELECT * INTO g FROM public.kf_games WHERE id=p_game_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Game not found'; END IF;
 IF g.kf_last_validated_request=p_request_id THEN
   RETURN jsonb_build_object('status',g.status,'result',g.result,'winner_id',g.winner_id,
    'white_time_left',g.white_time_left,'black_time_left',g.black_time_left,
    'last_move_at',g.last_move_at,'clock_started_at',g.clock_started_at,
    'server_received_at',g.last_move_at,'duplicate',true);
 END IF;
 IF g.status <> 'active' OR g.fen IS DISTINCT FROM p_expected_fen OR g.turn IS DISTINCT FROM p_expected_turn THEN
   RAISE EXCEPTION 'Stale game position';
 END IF;
 IF p_player_id IS DISTINCT FROM (CASE WHEN g.turn='w' THEN g.white_id ELSE g.black_id END) THEN
   RAISE EXCEPTION 'Not your turn';
 END IF;
 IF g.is_bloodblade AND ((g.turn='w' AND g.white_handicap IS NULL) OR (g.turn='b' AND g.black_handicap IS NULL)) THEN
   RAISE EXCEPTION 'Bloodblade sacrifice required';
 END IF;
 IF g.clock_started_at IS NULL OR p_move_received_at < g.clock_started_at THEN
   RAISE EXCEPTION 'Game clock has not started';
 END IF;
 IF g.turn='w' AND g.white_first_move_at IS NULL AND
     p_move_received_at >= g.clock_started_at + interval '20 seconds' THEN
   RAISE EXCEPTION 'White first-move deadline expired';
 END IF;
 IF g.turn='b' AND g.black_first_move_at IS NULL AND
     (g.last_move_at IS NULL OR p_move_received_at >= g.last_move_at + interval '20 seconds') THEN
   RAISE EXCEPTION 'Black first-move deadline expired';
 END IF;
 v_anchor := GREATEST(COALESCE(g.last_move_at,g.clock_started_at),g.clock_started_at);
 IF p_move_received_at < v_anchor THEN RAISE EXCEPTION 'Invalid move timestamp order'; END IF;
 v_elapsed := GREATEST(0,extract(epoch FROM (p_move_received_at-v_anchor)))::numeric;
 -- Fixed max 300 ms per accepted move, no shared bank or game limit.
 -- This is an elapsed-time allowance, not independently measured network latency.
 v_credit := LEAST(v_elapsed,0.300);
 v_elapsed := GREATEST(0,v_elapsed-v_credit);
 v_white := COALESCE(g.white_time_left,300);
 v_black := COALESCE(g.black_time_left,300);
 v_status := p_status; v_result := p_result; v_winner := p_winner_id;
 IF g.turn='w' THEN
   v_white:=GREATEST(0,v_white-v_elapsed);
   IF v_white=0 THEN v_status:='completed';v_result:='0-1';v_winner:=g.black_id; END IF;
 ELSE
   v_black:=GREATEST(0,v_black-v_elapsed);
   IF v_black=0 THEN v_status:='completed';v_result:='1-0';v_winner:=g.white_id; END IF;
 END IF;
 IF v_status NOT IN ('active','completed') THEN RAISE EXCEPTION 'Invalid move status'; END IF;
 IF v_status='active' AND (v_result IS NOT NULL OR v_winner IS NOT NULL) THEN RAISE EXCEPTION 'Unexpected result'; END IF;
 IF v_status='completed' AND
   NOT ((v_result='1-0' AND v_winner=g.white_id) OR
        (v_result='0-1' AND v_winner=g.black_id) OR
        (v_result='1/2-1/2' AND v_winner IS NULL)) THEN
   RAISE EXCEPTION 'Invalid result and winner'; END IF;
 PERFORM set_config('app.kf_validated_move_v2','on',true);
 UPDATE public.kf_games
 SET fen=CASE WHEN (g.turn='w' AND v_white=0) OR (g.turn='b' AND v_black=0) THEN g.fen ELSE p_new_fen END,
     pgn=CASE WHEN (g.turn='w' AND v_white=0) OR (g.turn='b' AND v_black=0) THEN g.pgn ELSE p_new_pgn END,
     turn=CASE WHEN (g.turn='w' AND v_white=0) OR (g.turn='b' AND v_black=0) THEN g.turn ELSE p_new_turn END,
     last_move=CASE WHEN (g.turn='w' AND v_white=0) OR (g.turn='b' AND v_black=0) THEN g.last_move ELSE p_last_move END,
     status=v_status,result=v_result,winner_id=v_winner,
     white_time_left=v_white,black_time_left=v_black,
     last_move_at=clock_timestamp(),
     completed_at=CASE WHEN v_status='completed' THEN clock_timestamp() ELSE NULL END,
     updated_at=v_now,
     draw_offer_by=NULL,draw_offer_status=NULL,draw_offer_at=NULL,
     kf_last_validated_request=p_request_id
 WHERE id=p_game_id
 RETURNING * INTO g;
 RETURN jsonb_build_object(
   'status',g.status,'result',g.result,'winner_id',g.winner_id,
   'white_time_left',g.white_time_left,'black_time_left',g.black_time_left,
   'last_move_at',g.last_move_at,'clock_started_at',g.clock_started_at,
   'fen',g.fen,'pgn',g.pgn,'turn',g.turn,
   'server_received_at',p_move_received_at,
   'server_completed_at',clock_timestamp());
END;
$function$;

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

  INSERT INTO public.kf_tournaments (status, scheduled_at, bracket_size, created_at)
  VALUES ('registration', v_next_time, 8, now())
  RETURNING * INTO t;

  RETURN t;
END;
$function$;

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
    'windows',me.windows,
    'expelled',me.expelled_at is not null,
    'second_chance',case when kf_league.second_eligible(g.id,me.user_id,g.round_no) and not g.finished then jsonb_build_object(
      'day',g.round_no,'closes',cutoff-interval '30 minutes','end',cutoff,
      'windows',me.second_windows,'can_edit',now()<cutoff-interval '30 minutes',
      'peers',coalesce((select jsonb_agg(jsonb_build_object('player',m.user_id,'name',u.raw_user_meta_data->>'username','windows',m.second_windows) order by m.lot)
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
      (select jsonb_object_agg(m.user_id::text,m.windows)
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

CREATE OR REPLACE FUNCTION public.kf_league_round_exchange(key uuid, matches jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare g kf_league.groups; cutoff timestamptz; x jsonb; a uuid; b uuid; t timestamptz; used uuid[]:='{}'; m kf_league.members;
begin
 perform kf_league.require_worker('schedule',key);
 select * into g from kf_league.groups where ticket=key and not finished and round_no<18 and retry_at>clock_timestamp() for update;
 if not found then return null; end if;
 cutoff:=g.deadline+g.round_no*interval '24 hours';
 if matches is null then
 return jsonb_build_object('announced',extract(epoch from clock_timestamp()+interval '5 seconds')*1000,'end',extract(epoch from cutoff+interval '24 hours')*1000,
 'players',coalesce((select jsonb_agg(jsonb_build_object('id',user_id,'windows',windows) order by lot) from kf_league.members where group_id=g.id and expelled_at is null),'[]'::jsonb),
 'history',coalesce((select jsonb_agg(jsonb_build_object('host',host,'guest',guest)) from kf_league.valid_fixtures where gid=g.id),'[]'::jsonb));
 end if;
 if jsonb_typeof(matches)<>'array' or jsonb_array_length(matches)>5 then raise exception 'Invalid pairing'; end if;
 for x in select value from jsonb_array_elements(matches) loop
 a:=(x->>'host')::uuid; b:=(x->>'guest')::uuid; t:=to_timestamp((x->>'start')::double precision/1000);
 if a=b or a=any(used) or b=any(used) or t<clock_timestamp()+interval '15 minutes' or mod(extract(epoch from t),900)<>0 or t+interval '15 minutes'>cutoff+interval '24 hours'
 or 2<>(select count(*) from kf_league.members m1 where m1.group_id=g.id and m1.expelled_at is null and m1.user_id in(a,b) and exists(select 1 from jsonb_array_elements(m1.windows) w where (w->>'start')::timestamptz<=t and (w->>'end')::timestamptz>=t+interval '15 minutes'))
 then raise exception 'Invalid pairing'; end if;
 used:=used||array[a,b]; select * into strict m from kf_league.members where user_id=a;
 insert into kf_league.fixtures(gid,day,host,guest,starts,mode,style) values(g.id,g.round_no+1,a,b,t,m.mode,m.style);
 end loop;
 update kf_league.groups set round_no=round_no+1,ticket=null,retry_at=null where id=g.id;
 update kf_league.members set second_day=case when expelled_at is null and windows<>'[]'::jsonb and not(user_id=any(used)) then g.round_no+1 else null end, second_windows='[]'::jsonb, second_mode=mode, second_style=style, windows='[]'::jsonb where group_id=g.id;
 return 'true'::jsonb;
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

CREATE OR REPLACE FUNCTION public.kf_process_first_move_deadlines()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  g public.kf_games%ROWTYPE;
    v_now timestamptz;
      v_winner uuid;
        v_result text;
        BEGIN
          FOR g IN
              SELECT *
                  FROM public.kf_games
                      WHERE status = 'active'
                            AND clock_started_at IS NOT NULL
                                  AND (
                                          NOT COALESCE(is_roulette, false)
                                                  OR roulette_opening_applied_at IS NOT NULL
                                                        )
                                                              AND (
                                                                      (
                                                                                white_first_move_at IS NULL
                                                                                          AND clock_started_at <= clock_timestamp() - interval '20 seconds'
                                                                                                  )
                                                                                                          OR
                                                                                                                  (
                                                                                                                            white_first_move_at IS NOT NULL
                                                                                                                                      AND black_first_move_at IS NULL
                                                                                                                                                AND white_first_move_at <= clock_timestamp() - interval '20 seconds'
                                                                                                                                                        )
                                                                                                                                                              )
                                                                                                                                                                  FOR UPDATE SKIP LOCKED
                                                                                                                                                                    LOOP
                                                                                                                                                                        v_now := clock_timestamp();

                                                                                                                                                                            IF g.white_first_move_at IS NULL THEN
                                                                                                                                                                                  v_winner := g.black_id;
                                                                                                                                                                                        v_result := '0-1';
                                                                                                                                                                                            ELSE
                                                                                                                                                                                                  v_winner := g.white_id;
                                                                                                                                                                                                        v_result := '1-0';
                                                                                                                                                                                                            END IF;

                                                                                                                                                                                                                IF g.is_tournament THEN
                                                                                                                                                                                                                      UPDATE public.kf_games
                                                                                                                                                                                                                            SET status = 'completed',
                                                                                                                                                                                                                                      result = v_result,
                                                                                                                                                                                                                                                winner_id = v_winner,
                                                                                                                                                                                                                                                          completed_at = v_now,
                                                                                                                                                                                                                                                                    updated_at = v_now
                                                                                                                                                                                                                                                                          WHERE id = g.id
                                                                                                                                                                                                                                                                                  AND status = 'active';
                                                                                                                                                                                                                                                                                      ELSE
                                                                                                                                                                                                                                                                                            UPDATE public.kf_games
                                                                                                                                                                                                                                                                                                  SET status = 'cancelled',
                                                                                                                                                                                                                                                                                                            completed_at = v_now,
                                                                                                                                                                                                                                                                                                                      updated_at = v_now
                                                                                                                                                                                                                                                                                                                            WHERE id = g.id
                                                                                                                                                                                                                                                                                                                                    AND status = 'active';

                                                                                                                                                                                                                                                                                                                                          DELETE FROM public.kf_match_queue
                                                                                                                                                                                                                                                                                                                                                WHERE game_id = g.id
                                                                                                                                                                                                                                                                                                                                                        AND status = 'matched';
                                                                                                                                                                                                                                                                                                                                                            END IF;
                                                                                                                                                                                                                                                                                                                                                              END LOOP;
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
-- Remaining new championship objects must be removed separately after checking dependencies.
commit;
