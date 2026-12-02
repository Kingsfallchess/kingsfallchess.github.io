alter table kf_wc.challenger_availability add column role text not null default 'challenger' check(role in ('champion','challenger')), add column opened_at timestamptz;
alter table kf_wc.challenger_availability drop constraint challenger_availability_pkey, add primary key(cycle_id,role), add unique(mail_id);
create or replace function kf_wc.capture_challenger() returns trigger language plpgsql set search_path='' as $$
declare decided timestamptz:=clock_timestamp();
begin
 if new.status='challenger_ready' and new.challenger is not null and new.champion is not null then
 insert into kf_wc.challenger_availability(cycle_id,role,player,won_at) values(new.id,'challenger',new.challenger,decided),(new.id,'champion',new.champion,decided) on conflict(cycle_id,role) do nothing;
 end if;
 return new;
end $$;
insert into kf_wc.challenger_availability(cycle_id,role,player,won_at) select a.cycle_id,'champion',c.champion,a.won_at from kf_wc.challenger_availability a join kf_wc.cycles c on c.id=a.cycle_id where c.status in ('challenger_ready','scheduled') and c.champion is not null on conflict do nothing;
CREATE OR REPLACE FUNCTION kf_wc.challenger_mail_pending()
 RETURNS boolean
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
 select exists(select 1 from kf_wc.challenger_availability a join kf_wc.cycles c on c.id=a.cycle_id join auth.users u on u.id=a.player
 where not a.mail_sent and a.won_at+interval '240 hours'>now() and c.status='challenger_ready' and a.player=case a.role when 'champion' then c.champion else c.challenger end and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false) and nullif(trim(u.email),'') is not null)
$function$
;
CREATE OR REPLACE FUNCTION kf_wc.dispatch_challenger_mail()
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare api_key text; endpoint text; j record; status_code integer; response_body text;
begin
 if not pg_try_advisory_xact_lock(72941029) then return; end if;
 if not exists(select 1 from kf_wc.challenger_availability where not mail_sent and retry_at<=now() and won_at+interval '240 hours'>now()) then return; end if;
 select decrypted_secret into api_key from vault.decrypted_secrets where name='kf_apps_script_secret';
 select decrypted_secret into endpoint from vault.decrypted_secrets where name='kf_apps_script_url';
 if nullif(trim(api_key),'') is null or endpoint is null or endpoint !~ '^https://script[.]google[.]com/' then return; end if;
 for j in select a.cycle_id,a.mail_id,a.role,a.attempts,u.email from kf_wc.challenger_availability a join kf_wc.cycles c on c.id=a.cycle_id join auth.users u on u.id=a.player
 where not a.mail_sent and a.retry_at<=now() and a.won_at+interval '240 hours'>now() and c.status='challenger_ready' and a.player=case a.role when 'champion' then c.champion else c.challenger end and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false) and nullif(trim(u.email),'') is not null
 limit 2 for update of a skip locked
 loop
 begin
 select status,content into status_code,response_body from kf_mail.http_post(endpoint::varchar,jsonb_build_object('secret',api_key,'id',j.mail_id::text,'to',j.email,'subject',case when j.role='champion' then 'Kingsfall Chess | Defend Your Championship Belt' else 'Kingsfall Chess | Congratulations, Challenger!' end,'body',case when j.role='champion' then 'Champion, It''s Time to Defend Your Crown!'||chr(10)||'A new challenger has emerged. You must defend your World Championship Belt within the next 10 days.'||chr(10)||'Tap the button below to select the dates and times you are available to play.'||chr(10)||'You can select multiple dates and times in your local time zone.'||chr(10)||'https://kingsfallchess.github.io/?wc_availability=1'||chr(10)||'The Crown Is Yours. Defend It.' else 'Congratulations, Challenger!'||chr(10)||chr(10)||'You have won the Challengers Tournament and earned the right to fight for the World Championship Belt.'||chr(10)||chr(10)||'Tap the link below to select the dates and times you are available over the next 10 days.'||chr(10)||'You can select multiple dates and times in your local time zone. The earliest selectable start is 30 hours from opening the selection page.'||chr(10)||chr(10)||'https://kingsfallchess.github.io/?wc_availability=1'||chr(10)||chr(10)||'The final match date will be confirmed separately.' end)::text::varchar,'application/json');
 if status_code between 200 and 299 and (response_body::jsonb->'ok') is distinct from 'true'::jsonb then status_code:=422; end if;
 exception when others then status_code:=0;
 end;
 update kf_wc.challenger_availability set mail_sent=coalesce(status_code,0) between 200 and 299,last_status=coalesce(status_code,0),attempts=attempts+1,retry_at=clock_timestamp()+make_interval(mins=>least(60,1<<least(attempts,6))) where mail_id=j.mail_id;
 end loop;
end $function$
;
create or replace function public.kf_wc_my_availability() returns jsonb language sql volatile security definer set search_path='' as $$
 update kf_wc.challenger_availability a set opened_at=statement_timestamp() from kf_wc.cycles c where c.id=a.cycle_id and c.status='challenger_ready' and a.player=auth.uid() and a.player=case a.role when 'champion' then c.champion else c.challenger end
 returning jsonb_build_object('role',a.role,'cycle_id',a.cycle_id,'server_now',a.opened_at,'earliest',a.opened_at+interval '30 hours','deadline',a.won_at+interval '240 hours','slots',a.slots,'submitted_at',a.submitted_at)
$$;
CREATE OR REPLACE FUNCTION public.kf_wc_submit_availability(p_slots timestamp with time zone[])
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a kf_wc.challenger_availability%rowtype; t timestamptz:=clock_timestamp();
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 select av.* into a from kf_wc.challenger_availability av join kf_wc.cycles c on c.id=av.cycle_id
 where av.player=auth.uid() and av.player=case av.role when 'champion' then c.champion else c.challenger end and c.status='challenger_ready'
 for update of c,av;
 if not found then raise exception 'No active challenger invitation'; end if;
 if coalesce(cardinality(p_slots),0)<1 or cardinality(p_slots)>480 or array_ndims(p_slots)<>1 then raise exception 'Choose one or more available times'; end if;
 if exists(select 1 from unnest(p_slots) s where s is null or not isfinite(s) or a.opened_at is null or s<a.opened_at+interval '30 hours' or s<=t or s+interval '75 minutes'>a.won_at+interval '240 hours' or extract(epoch from s)::numeric % 1800<>0) then raise exception 'A time is outside the permitted window. Reload and select again.'; end if;
 update kf_wc.challenger_availability set slots=(select array_agg(distinct s order by s) from unnest(p_slots) s),submitted_at=t where cycle_id=a.cycle_id and player=a.player;
 return true;
end $function$
;
create or replace function public.kf_wc_admin_availability() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 return (select jsonb_build_object('cycle_id',c.id,'champion',b.slots,'challenger',a.slots,'deadline',a.won_at+interval '240 hours','common',array(select t from unnest(a.slots) t where t=any(b.slots) and t>now() and extract(epoch from t)::numeric % 1800=0 and t+interval '75 minutes'<=a.won_at+interval '240 hours' order by t)) from kf_wc.cycles c join kf_wc.challenger_availability a on a.cycle_id=c.id and a.role='challenger' join kf_wc.challenger_availability b on b.cycle_id=c.id and b.role='champion' where c.status in ('challenger_ready','scheduled') order by a.won_at desc limit 1);
end $$;
CREATE OR REPLACE FUNCTION public.kf_wc_schedule(p_starts_at timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare cid uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 perform public.kf_admin_list_features();
 perform pg_advisory_xact_lock(72941027);
 if p_starts_at is null or not isfinite(p_starts_at) or p_starts_at<=clock_timestamp() then raise exception 'Choose a future start'; end if;
 select id into cid from kf_wc.cycles where status in ('challenger_ready','scheduled') and champion is not null and challenger is not null for update;
 if cid is null then raise exception 'No official challenger and champion'; end if;
 if (select count(distinct role) from kf_wc.challenger_availability where cycle_id=cid and p_starts_at=any(slots) and extract(epoch from p_starts_at)::numeric % 1800=0 and p_starts_at+interval '75 minutes'<=won_at+interval '240 hours')<>2 then raise exception 'Select a time proposed by both players'; end if;
 if exists(select 1 from kf_league.fixtures where starts < p_starts_at+interval '75 minutes' and starts+interval '15 minutes' > p_starts_at-interval '15 minutes' and state not in ('completed','cancelled'))
 or exists(select 1 from public.kf_tournaments where scheduled_at >= p_starts_at-interval '15 minutes' and scheduled_at < p_starts_at+interval '75 minutes' and status not in ('completed','cancelled'))
 then raise exception 'Conflicting league or tournament fixture'; end if;
 update kf_wc.cycles set starts_at=p_starts_at,status='scheduled' where id=cid;
 return true;
end $function$
;
create or replace function kf_wc.wake_challenger_mail() returns trigger language plpgsql security definer set search_path='' as $$
declare job_name text:='kf-wc-mail-wake-'||new.mail_id::text;
begin
 if new.role='challenger' and not new.mail_sent then
 perform cron.schedule(job_name,'1 seconds',format('select kf_wc.run_challenger_mail_wake(%L)',job_name));
 end if;
 return new;
end $$;
select cron.unschedule(jobid) from cron.job where jobname='kf-wc-challenger-email-backup';