-- Draft Phase 1 migration. Apply as one transaction only after review.
-- Existing score/profile rows remain available to legacy clients.
create table public.switchyard_players (
  player_id uuid primary key,
  secret_hash text not null check (secret_hash ~ '^[0-9a-f]{64}$'),
  nickname text check (nickname is null or char_length(nickname) between 2 and 20),
  avatar text not null default 'conductor' check (avatar in ('conductor','engineer','steam','express','fox','robot')),
  balance bigint not null default 0 check (balance between 0 and 9007199254740991),
  owned text[] not null default array['golden']::text[],
  selected text not null default 'golden' check (selected = any(owned)),
  best_distance integer not null default 0 check (best_distance >= 0),
  best_stage integer not null default 1 check (best_stage > 0),
  best_at timestamptz not null default now(),
  revision bigint not null default 0
);
create table public.switchyard_runs (
  player_id uuid not null references public.switchyard_players,
  run_id uuid not null,
  proof_hash text not null check (proof_hash ~ '^[0-9a-f]{64}$'),
  distance_meters integer not null check (distance_meters > 0),
  points integer not null check (points >= 0),
  stage integer not null check (stage > 0),
  finished_at timestamptz not null default now(),
  primary key (player_id, run_id),
  unique (player_id, proof_hash)
);
create table public.switchyard_wallet_events (
  player_id uuid not null references public.switchyard_players,
  event_id text not null,
  amount bigint not null,
  reason text not null check (reason in ('legacy','run','purchase')),
  created_at timestamptz not null default now(),
  primary key (player_id, event_id)
);
alter table public.switchyard_players enable row level security;
alter table public.switchyard_runs enable row level security;
alter table public.switchyard_wallet_events enable row level security;
revoke all on public.switchyard_players, public.switchyard_runs, public.switchyard_wallet_events from public, anon, authenticated;
grant select, insert, update on public.switchyard_players to service_role;
grant select, insert on public.switchyard_runs, public.switchyard_wallet_events to service_role;
create index switchyard_players_rank on public.switchyard_players (best_distance desc, best_at, player_id) where nickname is not null and best_distance > 0;

-- The internal view includes IDs to calculate a player's own rank. The Edge
-- Function exposes only an explicit selection of public display fields.
create view public.switchyard_progress_rankings with (security_invoker = true) as
select player_id, nickname, avatar, best_distance as distance_meters, best_stage as stage, best_at as achieved_at
from public.switchyard_players where nickname is not null and best_distance > 0
union all
select d.player_id, p.nickname, p.avatar, d.distance_meters, d.stage, d.achieved_at
from public.switchyard_distance_scores d join public.switchyard_profiles p using (player_id)
where not exists (select 1 from public.switchyard_players n where n.player_id = d.player_id);
revoke all on public.switchyard_progress_rankings from public, anon, authenticated;
grant select on public.switchyard_progress_rankings to service_role;

-- One transaction per operation. Lock the player row so concurrent runs and
-- purchases cannot overwrite a balance. The server supplies verified metrics.
create function public.switchyard_progress(
  p_player_id uuid, p_secret_hash text, p_action text, p_data jsonb default '{}'::jsonb
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  player public.switchyard_players%rowtype;
  legacy_profile public.switchyard_profiles%rowtype;
  legacy_best public.switchyard_distance_scores%rowtype;
  item text;
  price integer;
  credit bigint;
  unlocked text[];
  new_name text;
  new_avatar text;
  new_run uuid;
  proof text;
  points integer;
  distance integer;
  stage integer;
  rank_position bigint;
  inserted integer;
  result_message text := '';
begin
  if p_secret_hash is null or p_secret_hash !~ '^[0-9a-f]{64}$' then
    return jsonb_build_object('error','Invalid player credentials','status',401);
  end if;
  if p_action = 'open' then
    -- Existing private v4 device IDs are the legacy ownership credential.
    -- An upgraded device keeps that ID and adds a separate 256-bit secret.
    select * into legacy_profile from public.switchyard_profiles where player_id=p_player_id;
    select * into legacy_best from public.switchyard_distance_scores where player_id=p_player_id;
    -- Cosmetic-only legacy wallets were not server verified. Grandfather a
    -- bounded snapshot once; all future credits come solely from verified runs.
    credit := least(10000, greatest(0, coalesce((p_data->>'legacyBalance')::bigint,0)));
    select array_agg(t.id order by t.pos) into unlocked
    from unnest(array['golden','bramble','ironhaul','silverline','ember','express']) with ordinality t(id,pos)
    where t.id='golden' or coalesce(p_data->'legacyOwned','[]'::jsonb) ? t.id;
    item := p_data->>'legacySelected';
    if item is null or not (item = any(unlocked)) then item := 'golden'; end if;
    insert into public.switchyard_players
      (player_id,secret_hash,nickname,avatar,balance,owned,selected,best_distance,best_stage,best_at)
    values
      (p_player_id,p_secret_hash,legacy_profile.nickname,coalesce(legacy_profile.avatar,'conductor'),
       credit,unlocked,item,coalesce(legacy_best.distance_meters,0),coalesce(legacy_best.stage,1),
       coalesce(legacy_best.achieved_at,now()))
    on conflict (player_id) do nothing;
    get diagnostics inserted = row_count;
    if inserted = 1 and credit > 0 then
      insert into public.switchyard_wallet_events(player_id,event_id,amount,reason)
      values(p_player_id,'legacy-import',credit,'legacy');
    end if;
  end if;
  select * into player from public.switchyard_players where player_id=p_player_id for update;
  if not found or player.secret_hash <> p_secret_hash then
    return jsonb_build_object('error','Player credentials not recognized','status',401);
  end if;

  if p_action = 'profile' then
    new_name := nullif(btrim(p_data->>'nickname'),'');
    new_avatar := p_data->>'avatar';
    if (new_name is not null and (char_length(new_name) not between 2 and 20 or new_name ~ '[[:cntrl:]]'))
       or new_avatar is null or new_avatar not in ('conductor','engineer','steam','express','fox','robot') then
      return jsonb_build_object('error','Invalid profile','status',400);
    end if;
    update public.switchyard_players set nickname=new_name, avatar=new_avatar, revision=revision+1
    where player_id=p_player_id and (nickname is distinct from new_name or avatar is distinct from new_avatar);
  elsif p_action = 'run' then
    new_run := (p_data->>'runId')::uuid;
    proof := p_data->>'proofHash';
    points := (p_data->>'points')::integer;
    distance := (p_data->>'distance')::integer;
    stage := (p_data->>'stage')::integer;
    if exists(select 1 from public.switchyard_runs r where r.player_id=p_player_id and r.run_id=new_run and r.proof_hash<>proof) then
      return jsonb_build_object('error','Run ID already used','status',409);
    end if;
    insert into public.switchyard_runs(player_id,run_id,proof_hash,distance_meters,points,stage)
    values(p_player_id,new_run,proof,distance,points,stage) on conflict do nothing;
    get diagnostics inserted = row_count;
    if inserted=1 then
      credit := least(points::bigint,9007199254740991-player.balance);
      insert into public.switchyard_wallet_events(player_id,event_id,amount,reason)
      values(p_player_id,'run:'||new_run::text,credit,'run');
      update public.switchyard_players set
        balance=balance+credit,
        best_distance=greatest(best_distance,distance),
        best_stage=case when distance>best_distance then stage else best_stage end,
        best_at=case when distance>best_distance then now() else best_at end,
        revision=revision+1 where player_id=p_player_id;
    end if;
  elsif p_action = 'purchase' then
    item := p_data->>'trainId';
    price := case item when 'golden' then 0 when 'bramble' then 15 when 'ironhaul' then 30
      when 'silverline' then 50 when 'ember' then 80 when 'express' then 120 else null end;
    if price is null then return jsonb_build_object('error','Unknown train','status',400); end if;
    if item=any(player.owned) then
      update public.switchyard_players set selected=item,revision=revision+1 where player_id=p_player_id and selected<>item;
      result_message := 'Train equipped.';
    elsif player.balance < price then
      return jsonb_build_object('error','Not enough verified points','status',409);
    else
      update public.switchyard_players set balance=balance-price, owned=array_append(owned,item),
        selected=item,revision=revision+1 where player_id=p_player_id;
      insert into public.switchyard_wallet_events(player_id,event_id,amount,reason)
      values(p_player_id,'purchase:'||item,-price,'purchase');
      result_message := 'Train unlocked and equipped.';
    end if;
  elsif p_action not in ('open','state') then
    return jsonb_build_object('error','Unknown action','status',400);
  end if;
  select * into player from public.switchyard_players where player_id=p_player_id;
  if player.nickname is not null and player.best_distance>0 then
    select count(*)+1 into rank_position from public.switchyard_progress_rankings r
    where (r.distance_meters>player.best_distance)
       or (r.distance_meters=player.best_distance and (r.achieved_at,r.player_id)<(player.best_at,p_player_id));
  end if;
  return jsonb_build_object(
    'profile',jsonb_build_object('nickname',coalesce(player.nickname,''),'avatar',player.avatar),
    'garage',jsonb_build_object('balance',player.balance,'owned',player.owned,'selected',player.selected),
    'bestDistance',player.best_distance,'rank',rank_position,'revision',player.revision,
    'message',result_message
  );
end;
$$;
revoke all on function public.switchyard_progress(uuid,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.switchyard_progress(uuid,text,text,jsonb) to service_role;
