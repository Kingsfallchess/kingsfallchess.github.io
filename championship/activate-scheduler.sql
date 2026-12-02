-- Staging first; execute only after all championship migrations and checks.
begin;
select cron.schedule('kf-wc-title-autostart','1 second','select public.kf_wc_tick();');
commit;
