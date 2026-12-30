-- New device-scoped profiles; score history and ranking remain unchanged.
-- Draft only: generate a migration and test in a database before deployment.
create table if not exists public.switchyard_profiles (
  player_id uuid primary key,
  nickname text not null check (char_length(nickname) between 2 and 20),
  avatar text not null default 'conductor'
    check (avatar in ('conductor','engineer','steam','express','fox','robot'))
);
alter table public.switchyard_profiles enable row level security;
revoke all on public.switchyard_profiles from public, anon, authenticated;
grant select, insert, update on public.switchyard_profiles to service_role;

insert into public.switchyard_profiles (player_id, nickname)
select player_id, nickname from public.switchyard_scores
on conflict (player_id) do nothing;

create or replace view public.switchyard_rankings with (security_invoker = true) as
select coalesce(p.nickname, s.nickname) as nickname,
       coalesce(p.avatar, 'conductor') as avatar,
       s.score, s.stage, s.achieved_at
from public.switchyard_scores s
left join public.switchyard_profiles p on p.player_id = s.player_id;
revoke all on public.switchyard_rankings from public, anon, authenticated;
grant select on public.switchyard_rankings to service_role;

-- The Edge Function receives a private, random device ID that is never exposed
-- by the public ranking endpoint. No client role gets direct table access.
create or replace function public.update_switchyard_profile(
  p_player_id uuid, p_nickname text, p_avatar text
) returns void language sql security invoker set search_path = '' as $$
  insert into public.switchyard_profiles (player_id, nickname, avatar)
  values (p_player_id, p_nickname, p_avatar)
  on conflict (player_id) do update set nickname = excluded.nickname, avatar = excluded.avatar;
$$;
revoke all on function public.update_switchyard_profile(uuid,text,text) from public, anon, authenticated;
grant execute on function public.update_switchyard_profile(uuid,text,text) to service_role;

create or replace function public.record_switchyard_score_v2(
  p_player_id uuid, p_nickname text, p_avatar text, p_score integer, p_stage integer
) returns void language sql security invoker set search_path = '' as $$
  insert into public.switchyard_profiles (player_id, nickname, avatar)
  values (p_player_id, p_nickname, p_avatar)
  on conflict (player_id) do nothing;
  insert into public.switchyard_scores as existing (player_id, nickname, score, stage)
  values (p_player_id, p_nickname, p_score, p_stage)
  on conflict (player_id) do update
    set score = excluded.score, stage = excluded.stage, achieved_at = now()
    where excluded.score > existing.score;
$$;
revoke all on function public.record_switchyard_score_v2(uuid,text,text,integer,integer) from public, anon, authenticated;
grant execute on function public.record_switchyard_score_v2(uuid,text,text,integer,integer) to service_role;
