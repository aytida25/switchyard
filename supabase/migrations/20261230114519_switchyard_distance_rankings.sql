-- New distance rankings are independent of historical point scores.
-- Historic records have no stored replay/distance, so retain them unchanged.
create table if not exists public.switchyard_distance_scores (
  player_id uuid primary key references public.switchyard_profiles(player_id),
  distance_meters integer not null check (distance_meters > 0),
  stage integer not null check (stage > 0),
  achieved_at timestamptz not null default now()
);
alter table public.switchyard_distance_scores enable row level security;
revoke all on public.switchyard_distance_scores from public, anon, authenticated;
grant select, insert, update on public.switchyard_distance_scores to service_role;
create index if not exists switchyard_distance_scores_rank
  on public.switchyard_distance_scores (distance_meters desc, achieved_at asc);

create or replace view public.switchyard_distance_rankings with (security_invoker = true) as
select p.nickname, p.avatar, s.distance_meters, s.stage, s.achieved_at
from public.switchyard_distance_scores s
join public.switchyard_profiles p on p.player_id = s.player_id;
revoke all on public.switchyard_distance_rankings from public, anon, authenticated;
grant select on public.switchyard_distance_rankings to service_role;

create or replace function public.record_switchyard_run(
  p_player_id uuid, p_nickname text, p_avatar text, p_score integer,
  p_distance_meters integer, p_stage integer
) returns void language plpgsql security invoker set search_path = '' as $$
begin
  insert into public.switchyard_profiles (player_id, nickname, avatar)
  values (p_player_id, p_nickname, p_avatar)
  on conflict (player_id) do nothing;
  if p_score > 0 then
    perform public.record_switchyard_score_v2(p_player_id, p_nickname, p_avatar, p_score, p_stage);
  end if;
  insert into public.switchyard_distance_scores as existing (player_id, distance_meters, stage)
  values (p_player_id, p_distance_meters, p_stage)
  on conflict (player_id) do update
    set distance_meters = excluded.distance_meters, stage = excluded.stage, achieved_at = now()
    where excluded.distance_meters > existing.distance_meters;
end;
$$;
revoke all on function public.record_switchyard_run(uuid,text,text,integer,integer,integer)
  from public, anon, authenticated;
grant execute on function public.record_switchyard_run(uuid,text,text,integer,integer,integer)
  to service_role;
