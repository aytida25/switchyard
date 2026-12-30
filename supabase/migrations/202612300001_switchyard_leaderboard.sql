-- Public clients cannot read identifiers or write scores directly.
create table if not exists public.switchyard_scores (
  player_id uuid primary key,
  nickname text not null check (char_length(nickname) between 2 and 20),
  score integer not null check (score > 0),
  stage integer not null check (stage > 0),
  achieved_at timestamptz not null default now()
);

alter table public.switchyard_scores enable row level security;
revoke all on public.switchyard_scores from anon, authenticated;
grant select, insert, update on public.switchyard_scores to service_role;
create index if not exists switchyard_scores_rank
  on public.switchyard_scores (score desc, achieved_at asc);

create or replace function public.record_switchyard_score(
  p_player_id uuid, p_nickname text, p_score integer, p_stage integer
) returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.switchyard_scores as existing (player_id, nickname, score, stage)
  values (p_player_id, p_nickname, p_score, p_stage)
  on conflict (player_id) do update
    set nickname = excluded.nickname, score = excluded.score,
        stage = excluded.stage, achieved_at = now()
    where excluded.score > existing.score;
$$;

revoke all on function public.record_switchyard_score(uuid, text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.record_switchyard_score(uuid, text, integer, integer)
  to service_role;
