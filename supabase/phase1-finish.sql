-- Additive migration; preserve existing runs, wallet ledger and profiles.
-- Install before deploying the updated progress Edge Function.
create table public.switchyard_run_tickets (
  run_id uuid primary key,
  player_id uuid not null references public.switchyard_players on delete cascade,
  seed bigint not null check (seed between 0 and 4294967295),
  issued_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days'
);
create index switchyard_tickets_player_expiry on public.switchyard_run_tickets(player_id,expires_at);
create table public.switchyard_progress_rate (
  player_id uuid primary key references public.switchyard_players on delete cascade,
  window_start timestamptz not null,
  attempts integer not null check (attempts > 0)
);
create table public.switchyard_progress_release (
  singleton boolean primary key default true check (singleton),
  legacy_until timestamptz not null
);
insert into public.switchyard_progress_release(legacy_until) values(now()+interval '14 days');
alter table public.switchyard_run_tickets enable row level security;
alter table public.switchyard_progress_rate enable row level security;
alter table public.switchyard_progress_release enable row level security;
revoke all on public.switchyard_run_tickets,public.switchyard_progress_rate,public.switchyard_progress_release from public,anon,authenticated;
grant select,insert,delete on public.switchyard_run_tickets to service_role;
grant select,insert,update on public.switchyard_progress_rate to service_role;
grant select on public.switchyard_progress_release to service_role;

create function public.switchyard_progress_v2(
  p_player_id uuid, p_secret_hash text, p_action text, p_data jsonb default '{}'::jsonb
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  player public.switchyard_players%rowtype;
  ticket public.switchyard_run_tickets%rowtype;
  legacy_until timestamptz;
  attempts integer;
  v_run uuid;
  v_seed bigint;
  v_ticks integer;
  v_version integer;
  issued timestamptz := clock_timestamp();
begin
  select r.legacy_until into legacy_until from public.switchyard_progress_release r;
  if p_action='open' then
    -- Legacy local cosmetic wallets were grandfathered in Phase 1a; do not
    -- allow arbitrary new guests to mint points from browser storage anymore.
    return public.switchyard_progress(p_player_id,p_secret_hash,p_action,
      case when issued < legacy_until and (p_data->>'clientVersion') is distinct from '4'
        then p_data else '{}'::jsonb end);
  end if;
  select * into player from public.switchyard_players where player_id=p_player_id for update;
  if not found or player.secret_hash is distinct from p_secret_hash then
    return jsonb_build_object('error','Player credentials not recognized','status',401);
  end if;
  if p_action in ('issue','authorize') then
    insert into public.switchyard_progress_rate as q(player_id,window_start,attempts)
      values(p_player_id,date_trunc('minute',issued),1)
      on conflict(player_id) do update set
        attempts=case when q.window_start=excluded.window_start then q.attempts+1 else 1 end,
        window_start=excluded.window_start
      returning q.attempts into attempts;
    if attempts>30 then
      return jsonb_build_object('error','Too many run requests. Retry in a minute.','status',429);
    end if;
  end if;
  if p_action='issue' then
    v_run := (p_data->>'runId')::uuid;
    v_seed := (p_data->>'seed')::bigint;
    delete from public.switchyard_run_tickets where player_id=p_player_id and expires_at<issued;
    -- Bound abandoned tickets while supporting multiple devices and offline runs.
    if (select count(*) from public.switchyard_run_tickets where player_id=p_player_id
        and not exists(select 1 from public.switchyard_runs r
          where r.player_id=p_player_id and r.run_id=switchyard_run_tickets.run_id)) >= 1000 then
      return jsonb_build_object('error','Too many outstanding run tickets.','status',429);
    end if;
    insert into public.switchyard_run_tickets(run_id,player_id,seed,issued_at,expires_at)
      values(v_run,p_player_id,v_seed,issued,issued+interval '7 days') returning * into ticket;
    return jsonb_build_object('ticket',jsonb_build_object('id',ticket.run_id,'seed',ticket.seed,'expiresAt',ticket.expires_at));
  elsif p_action in ('authorize','run') then
    v_run := (p_data->>'runId')::uuid;
    v_version := (p_data->>'version')::integer;
    -- Previous queued proofs remain valid for a defined upgrade window.
    if v_version in (1,2,3) and issued<legacy_until then
      if p_action='authorize' then return jsonb_build_object('ok',true); end if;
    elsif v_version=4 then
      v_seed := (p_data->>'seed')::bigint;
      v_ticks := (p_data->>'ticks')::integer;
      if v_ticks is null or v_ticks not between 1 and 81000 then
        return jsonb_build_object('error','Invalid run duration','status',422);
      end if;
      select * into ticket from public.switchyard_run_tickets
        where run_id=v_run and player_id=p_player_id;
      if not found or ticket.seed is distinct from v_seed then
        return jsonb_build_object('error','Ranked run ticket not recognized','status',422);
      end if;
      if not exists(select 1 from public.switchyard_runs where player_id=p_player_id and run_id=v_run) then
        if issued > ticket.expires_at or v_ticks/30.0 > extract(epoch from issued-ticket.issued_at)+3 then
          return jsonb_build_object('error','Ranked run ticket expired or run duration invalid','status',422);
        end if;
      end if;
      if p_action='authorize' then return jsonb_build_object('ok',true); end if;
    else
      return jsonb_build_object('error','Legacy run format no longer accepted. Refresh the game.','status',422);
    end if;
    return public.switchyard_progress(p_player_id,p_secret_hash,'run',p_data);
  end if;
  return public.switchyard_progress(p_player_id,p_secret_hash,p_action,p_data);
end;
$$;
revoke all on function public.switchyard_progress_v2(uuid,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.switchyard_progress_v2(uuid,text,text,jsonb) to service_role;

-- The old public leaderboard Edge Function has no device-secret authentication.
-- Freeze its writers (read access and historical records remain unchanged).
revoke execute on function public.record_switchyard_score(uuid,text,integer,integer) from public,anon,authenticated,service_role;
revoke execute on function public.record_switchyard_score_v2(uuid,text,text,integer,integer) from public,anon,authenticated,service_role;
revoke execute on function public.update_switchyard_profile(uuid,text,text) from public,anon,authenticated,service_role;
revoke execute on function public.record_switchyard_run(uuid,text,text,integer,integer,integer) from public,anon,authenticated,service_role;
