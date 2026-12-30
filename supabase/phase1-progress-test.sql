-- Run against a disposable PostgreSQL database after existing migrations and
-- phase1-progress.sql. No production data is used.
begin;
insert into public.switchyard_profiles(player_id,nickname,avatar) values
 ('09000000-0000-4000-8000-000000000001','Legacy Player','fox');
insert into public.switchyard_distance_scores(player_id,distance_meters,stage) values
 ('09000000-0000-4000-8000-000000000001',3000,2);

set local role service_role;
do $$
declare
  guest uuid := '09000000-0000-4000-8000-000000000002';
  legacy uuid := '09000000-0000-4000-8000-000000000001';
  secret text := repeat('a',64);
  wrong text := repeat('b',64);
  result jsonb;
  run1 jsonb := jsonb_build_object('runId','09000000-0000-4000-8000-000000000003',
    'proofHash',repeat('c',64),'points',20,'distance',2500,'stage',2);
  run2 jsonb := jsonb_build_object('runId','09000000-0000-4000-8000-000000000004',
    'proofHash',repeat('d',64),'points',4,'distance',1000,'stage',1);
begin
  result:=public.switchyard_progress(guest,secret,'open');
  assert result->'profile'->>'nickname'='';
  assert (result->'garage'->>'balance')::integer=0;
  result:=public.switchyard_progress(guest,wrong,'open');
  assert result->>'status'='401';
  result:=public.switchyard_progress(guest,wrong,'run',run1);
  assert result->>'status'='401';
  result:=public.switchyard_progress(guest,secret,'run',run1);
  assert (result->>'bestDistance')::integer=2500;
  assert (result->'garage'->>'balance')::integer=20;
  assert result->'rank'='null'::jsonb;
  assert not exists(select 1 from public.switchyard_progress_rankings where player_id=guest);
  result:=public.switchyard_progress(guest,secret,'run',run1);
  assert (result->'garage'->>'balance')::integer=20;
  result:=public.switchyard_progress(guest,secret,'run',run1||jsonb_build_object('runId','09000000-0000-4000-8000-000000000005'));
  assert (result->'garage'->>'balance')::integer=20;
  result:=public.switchyard_progress(guest,secret,'run',run2);
  assert (result->'garage'->>'balance')::integer=24;
  assert (result->>'bestDistance')::integer=2500;
  result:=public.switchyard_progress(guest,secret,'profile','{"nickname":"Rail Ace","avatar":"robot"}');
  assert result->>'rank'='2';
  assert (select nickname from public.switchyard_progress_rankings where player_id=guest)='Rail Ace';
  result:=public.switchyard_progress(guest,secret,'purchase','{"trainId":"bramble"}');
  assert (result->'garage'->>'balance')::integer=9;
  assert result->'garage'->>'selected'='bramble';
  result:=public.switchyard_progress(guest,secret,'purchase','{"trainId":"bramble"}');
  assert (result->'garage'->>'balance')::integer=9;
  result:=public.switchyard_progress(guest,secret,'purchase','{"trainId":"ironhaul"}');
  assert result->>'status'='409';
  result:=public.switchyard_progress(guest,secret,'profile','{"nickname":"New Name","avatar":"fox"}');
  assert result->>'rank'='2';
  assert (select nickname from public.switchyard_progress_rankings where player_id=guest)='New Name';
  result:=public.switchyard_progress(guest,secret,'profile','{"nickname":"","avatar":"fox"}');
  assert not exists(select 1 from public.switchyard_progress_rankings where player_id=guest);
  result:=public.switchyard_progress(legacy,secret,'open','{"legacyBalance":22,"legacyOwned":["golden","bramble"],"legacySelected":"bramble"}');
  assert result->'profile'->>'nickname'='Legacy Player';
  assert (result->>'bestDistance')::integer=3000;
  assert (result->'garage'->>'balance')::integer=22;
  assert (select count(*) from public.switchyard_progress_rankings where player_id=legacy)=1;
  result:=public.switchyard_progress(legacy,secret,'open','{"legacyBalance":1000}');
  assert (result->'garage'->>'balance')::integer=22;
  assert (select sum(amount) from public.switchyard_wallet_events where player_id=guest)=9;
end $$;
reset role;
do $$
begin
  assert not has_table_privilege('anon','public.switchyard_players','select');
  assert not has_table_privilege('authenticated','public.switchyard_runs','insert');
  assert not has_table_privilege('anon','public.switchyard_progress_rankings','select');
  assert not has_function_privilege('anon','public.switchyard_progress(uuid,text,text,jsonb)','execute');
  assert not has_function_privilege('authenticated','public.switchyard_progress(uuid,text,text,jsonb)','execute');
end $$;
rollback;
