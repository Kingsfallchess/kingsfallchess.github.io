-- Staging migration: apply after game-integration.sql. Only the title final is exempt from first-move deadlines; ordinary clocks and move validation are unchanged.
begin;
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

                                                      IF NOT OLD.is_championship_title AND v_now >= OLD.clock_started_at + interval '20 seconds' THEN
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

                                                                                                            IF NOT OLD.is_championship_title AND v_now >= v_anchor + interval '20 seconds' THEN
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
 IF NOT g.is_championship_title AND g.turn='w' AND g.white_first_move_at IS NULL
   AND p_move_received_at>=g.clock_started_at+interval '20 seconds' THEN
   RAISE EXCEPTION 'White first-move deadline expired';
 END IF;
 IF NOT g.is_championship_title AND g.turn='b' AND g.black_first_move_at IS NULL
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
 IF NOT g.is_championship_title AND g.turn='w' AND g.white_first_move_at IS NULL AND
     p_move_received_at >= g.clock_started_at + interval '20 seconds' THEN
   RAISE EXCEPTION 'White first-move deadline expired';
 END IF;
 IF NOT g.is_championship_title AND g.turn='b' AND g.black_first_move_at IS NULL AND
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
                      WHERE status = 'active' AND NOT is_championship_title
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
commit;
