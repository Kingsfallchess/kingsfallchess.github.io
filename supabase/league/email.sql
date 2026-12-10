-- Run once on the gameplay database. Configure the Resend sending-only API
-- key and verified From address in Vault as kf_resend_key and kf_email_from.
create schema kf_mail;
revoke all on schema kf_mail from public, anon, authenticated;
create extension http with schema kf_mail;

create table kf_mail.outbox (
  id uuid primary key default gen_random_uuid(),
  gid uuid not null,
  player uuid not null references auth.users on delete cascade,
  event text not null check(event in ('ready','final')),
  deadline timestamptz not null,
  standings text,
  next_level integer,
  retry_at timestamptz not null default now(),
  attempts integer not null default 0,
  accepted boolean not null default false,
  last_status integer,
  unique(gid,player,event)
);
revoke all on kf_mail.outbox from public, anon, authenticated;
create index on kf_mail.outbox(retry_at) where not accepted;

create function kf_mail.group_ready() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  insert into kf_mail.outbox(gid,player,event,deadline)
    select g.id,m.user_id,'ready',g.deadline
    from (select distinct group_id from inserted) i
    join kf_league.groups g on g.id=i.group_id
    join kf_league.members m on m.group_id=g.id
    where not g.finished and (select count(*) from kf_league.members where group_id=g.id)=10
    on conflict do nothing;
  return null;
end $$;
create trigger email_when_full after insert on kf_league.members
  referencing new table as inserted for each statement execute function kf_mail.group_ready();

create function kf_mail.group_finished() returns trigger
language plpgsql security definer set search_path='' as $$
declare board text;
begin
  select string_agg(format('%s. %s — %s',place,
    regexp_replace(left(coalesce(name,'Player'),60),'[[:cntrl:]]',' ','g'), points),
    chr(10) order by place) into board from kf_league.final_table where gid=new.id;
  insert into kf_mail.outbox(gid,player,event,deadline,standings,next_level)
    select gid,player,'final',now()+interval '24 hours',board,next_level
    from kf_league.final_table where gid=new.id on conflict do nothing;
  return null;
end $$;
create trigger email_when_finished after update of finished on kf_league.groups
  for each row when (new.finished and not old.finished) execute function kf_mail.group_finished();

create function kf_mail.dispatch() returns void language plpgsql set search_path='' as $$
declare api_key text; sender text; job record; fa boolean; subject text; message text;
  status_code integer; site constant text := 'https://kingsfallchess.github.io/';
begin
  delete from kf_mail.outbox where deadline<=now();
  if not exists(select from kf_mail.outbox where not accepted and retry_at<=now()) then return; end if;
  select decrypted_secret into api_key from vault.decrypted_secrets where name='kf_resend_key';
  select decrypted_secret into sender from vault.decrypted_secrets where name='kf_email_from';
  if nullif(trim(api_key),'') is null or nullif(trim(sender),'') is null then return; end if;

  for job in select q.*,u.email,upper(u.raw_user_meta_data->>'registration_country')='IR' as iran
    from kf_mail.outbox q join auth.users u on u.id=q.player
    where not q.accepted and q.retry_at<=now() and q.deadline>clock_timestamp()
      and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false)
      and nullif(trim(u.email),'') is not null
      and (q.event='final' or exists(select from kf_league.groups g
        join kf_league.members m on m.group_id=g.id where g.id=q.gid and not g.finished
        and m.user_id=q.player))
    order by q.retry_at,q.id limit 5 for update of q skip locked
  loop
    fa:=coalesce(job.iran,false);
    if job.event='ready' then
      subject:=case when fa then 'کینگزفال | لیگ ۱۰ نفره کامل شد' else 'Kingsfall | Your league is full' end;
      message:=case when fa then 'هر ۱۰ بازیکن ثبت‌نام کردند. وارد بخش لیگ شو و بازه‌هایی که می‌توانی بازی کنی را انتخاب کن.'
        else 'All 10 players have joined. Open League and select the times you are available to play.' end;
    else
      subject:=case when fa then 'کینگزفال | نتیجه نهایی لیگ' else 'Kingsfall | Final league standings' end;
      message:=case when fa then format('لیگ تمام شد. سطح جدید تو: %s',job.next_level)
        else format('The league has ended. Your new level is %s.',job.next_level) end
        ||chr(10)||chr(10)||case when fa then 'رتبه. بازیکن — امتیاز' else 'Rank. Player — Points' end
        ||chr(10)||job.standings;
    end if;
    begin
      select status into status_code from kf_mail.http(('POST','https://api.resend.com/emails',
        array[kf_mail.http_header('Authorization','Bearer '||api_key),
              kf_mail.http_header('Idempotency-Key',job.id::text)],
        'application/json',jsonb_build_object('from',sender,'to',array[job.email],
        'subject',subject,'text',message||chr(10)||chr(10)||site)::text)::kf_mail.http_request);
    exception when others then status_code:=0;
    end;
    update kf_mail.outbox set accepted=(status_code between 200 and 299),last_status=status_code,
      attempts=attempts+1,retry_at=clock_timestamp()+make_interval(mins=>least(60,1<<least(attempts,6)))
      where id=job.id;
    if status_code in (401,403,429) then exit; end if;
    perform pg_sleep(0.55);
  end loop;
end $$;
revoke all on all functions in schema kf_mail from public, anon, authenticated;
select cron.schedule('kf-league-email','0 * * * *','select kf_mail.dispatch()');
