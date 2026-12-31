-- Disposable database checks; run after phase1-progress.sql and phase1-finish.sql.
begin;
set local role service_role;
do $$
declare
  guest uuid := '11000000-0000-4000-8000-000000000001';
  other uuid := '11000000-0000-4000-8000-000000000002';
  id uuid := '11000000-0000-4000-8000-000000000003';
  secret text := repeat('a',64);
  wrong text := repeat('b',64);
  result jsonb;
  claim jsonb := jsonb_build_object('runId',id,'seed',4242,'version',4,'ticks',30);
  receipt jsonb:=claim||jsonb_build_object('proofHash',repeat('c',64),'points',20,'distance',2500,'stage',2);
begin
  result:=public.switchyard_progress_v2(guest,secret,'open','{"clientVersion":4,"legacyBalance":9999}');
  assert (result->'garage'->>'balance')::integer=0;
  result:=public.switchyard_progress_v2(other,wrong,'open','{"clientVersion":4}');
  assert (result->'garage'->>'balance')::integer=0;
  result:=public.switchyard_progress_v2(guest,wrong,'issue',claim);
  assert result->>'status'='401';
  result:=public.switchyard_progress_v2(guest,secret,'authorize',claim);
  assert result->>'status'='422';
  result:=public.switchyard_progress_v2(guest,secret,'issue',claim);
  assert result->'ticket'->>'id'=id::text;
  assert result->'ticket'->>'seed'='4242';
  result:=public.switchyard_progress_v2(other,wrong,'authorize',claim);
  assert result->>'status'='422';
  result:=public.switchyard_progress_v2(guest,secret,'authorize',claim||'{"seed":999}'::jsonb);
  assert result->>'status'='422';
  result:=public.switchyard_progress_v2(guest,secret,'authorize',claim||'{"ticks":9000}'::jsonb);
  assert result->>'status'='422';
  result:=public.switchyard_progress_v2(guest,secret,'authorize',claim);
  assert result->>'ok'='true';
  result:=public.switchyard_progress_v2(guest,secret,'run',receipt);
  assert (result->'garage'->>'balance')::integer=20;
  result:=public.switchyard_progress_v2(guest,secret,'run',receipt);
  assert (result->'garage'->>'balance')::integer=20;
  result:=public.switchyard_progress_v2(guest,secret,'run',receipt||jsonb_build_object('proofHash',repeat('d',64)));
  assert result->>'status'='409';
  result:=public.switchyard_progress_v2(guest,secret,'state');
  assert (result->>'bestDistance')::integer=2500;
  assert not exists(select 1 from public.switchyard_progress_rankings where player_id=guest);
  result:=public.switchyard_progress_v2(guest,secret,'profile','{"nickname":"Recovered Guest","avatar":"fox"}');
  assert (select nickname from public.switchyard_progress_rankings where player_id=guest)='Recovered Guest';
  for i in 1..40 loop
    result:=public.switchyard_progress_v2(guest,secret,'authorize',claim);
  end loop;
  assert result->>'status'='429';
end $$;
reset role;
do $$
begin
  assert not has_table_privilege('anon','public.switchyard_run_tickets','select');
  assert not has_function_privilege('authenticated','public.switchyard_progress_v2(uuid,text,text,jsonb)','execute');
  assert not has_function_privilege('service_role','public.record_switchyard_run(uuid,text,text,integer,integer,integer)','execute');
end $$;
-- Exercise the post-upgrade cutoff and expired-ticket behavior.
update public.switchyard_progress_release set legacy_until=now()-interval '1 day';
update public.switchyard_run_tickets set expires_at=now()-interval '1 second';
set local role service_role;
do $$
declare
  guest uuid := '11000000-0000-4000-8000-000000000001';
  secret text := repeat('a',64);
  result jsonb;
begin
  result:=public.switchyard_progress_v2(guest,secret,'run','{"runId":"11000000-0000-4000-8000-000000000005","version":3}');
  assert result->>'status'='422';
  -- Already credited tickets are idempotent even after expiry.
  result:=public.switchyard_progress_v2(guest,secret,'run',jsonb_build_object('runId','11000000-0000-4000-8000-000000000003','version',4,'seed',4242,'ticks',30,'proofHash',repeat('c',64),'points',20,'distance',2500,'stage',2));
  assert (result->'garage'->>'balance')::integer=20;
end $$;
rollback;
