import { verifyReplay } from '../_shared/replay.mjs';

const origins = new Set([
  'https://aytida25.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
]);
const maxBytes = 2_000_000;
const avatars = new Set(['conductor', 'engineer', 'steam', 'express', 'fox', 'robot']);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function namedKeys(variable: string): Record<string, string> {
  try {
    return JSON.parse(Deno.env.get(variable) ?? '{}');
  } catch {
    return {};
  }
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin');
  const allowedOrigin = origin && origins.has(origin) ? origin : 'https://aytida25.github.io';
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'apikey, authorization, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    Vary: 'Origin',
  };
  function respond(value: unknown, status = 200) {
    return new Response(JSON.stringify(value), { status, headers });
  }
  if (origin && !origins.has(origin)) return respond({ error: 'Origin not allowed' }, 403);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  // The public client uses a publishable key. It is not a player identity or a
  // secret; scores still have to pass replay verification before any write.
  const clientKey = request.headers.get('apikey');
  const allowedKeys = [
    ...Object.values(namedKeys('SUPABASE_PUBLISHABLE_KEYS')),
    Deno.env.get('SUPABASE_PUBLISHABLE_KEY'),
    Deno.env.get('SUPABASE_ANON_KEY'),
  ];
  if (!clientKey || !allowedKeys.includes(clientKey))
    return respond({ error: 'Invalid API key' }, 401);

  const url = Deno.env.get('SUPABASE_URL');
  const secret = namedKeys('SUPABASE_SECRET_KEYS').default || Deno.env.get('SUPABASE_SECRET_KEY');
  const key = secret || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return respond({ error: 'Leaderboard unavailable' }, 503);
  const dbHeaders: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
  };
  if (!secret) dbHeaders.Authorization = 'Bearer ' + key;

  try {
    if (request.method === 'GET') {
      const distance = new URL(request.url).searchParams.get('metric') === 'distance';
      const ranking = distance
        ? '/rest/v1/switchyard_distance_rankings?select=nickname,avatar,distance_meters,stage,achieved_at&order=distance_meters.desc,achieved_at.asc&limit=10'
        : '/rest/v1/switchyard_rankings?select=nickname,avatar,score,stage,achieved_at&order=score.desc,achieved_at.asc&limit=10';
      const result = await fetch(url + ranking, { headers: dbHeaders });
      if (!result.ok) return respond({ error: 'Leaderboard unavailable' }, 503);
      return respond({ scores: await result.json() });
    }
    if (request.method !== 'POST' && request.method !== 'PATCH')
      return respond({ error: 'Method not allowed' }, 405);
    if (Number(request.headers.get('content-length')) > maxBytes)
      return respond({ error: 'Replay too large' }, 413);

    // Limit the request as it arrives, including callers that omit Content-Length.
    const reader = request.body?.getReader();
    if (!reader) return respond({ error: 'Invalid request' }, 400);
    const decoder = new TextDecoder();
    let body = '',
      bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return respond({ error: 'Replay too large' }, 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    let data: { playerId?: unknown; nickname?: unknown; avatar?: unknown; proof?: unknown };
    try {
      data = JSON.parse(body);
    } catch {
      return respond({ error: 'Invalid request' }, 400);
    }
    if (
      !data ||
      typeof data.playerId !== 'string' ||
      !uuid.test(data.playerId) ||
      typeof data.nickname !== 'string'
    )
      return respond({ error: 'Invalid player' }, 400);
    const nickname = data.nickname.trim();
    if (nickname.length < 2 || nickname.length > 20 || /[\u0000-\u001f\u007f]/.test(nickname))
      return respond({ error: 'Nickname must be 2–20 characters' }, 400);

    const avatar = data.avatar ?? 'conductor';
    if (typeof avatar !== 'string' || !avatars.has(avatar))
      return respond({ error: 'Invalid avatar' }, 400);
    if (request.method === 'PATCH') {
      const result = await fetch(url + '/rest/v1/rpc/update_switchyard_profile', {
        method: 'POST',
        headers: dbHeaders,
        body: JSON.stringify({
          p_player_id: data.playerId,
          p_nickname: nickname,
          p_avatar: avatar,
        }),
      });
      if (!result.ok) return respond({ error: 'Could not save profile' }, 503);
      return respond({ ok: true });
    }

    const verified = verifyReplay(data.proof);
    if (!verified) return respond({ error: 'Run could not be verified' }, 422);
    const result = await fetch(url + '/rest/v1/rpc/record_switchyard_run', {
      method: 'POST',
      headers: dbHeaders,
      body: JSON.stringify({
        p_player_id: data.playerId,
        p_nickname: nickname,
        p_avatar: avatar,
        p_score: verified.score,
        p_distance_meters: verified.distance,
        p_stage: verified.stage,
      }),
    });
    if (!result.ok) return respond({ error: 'Could not save score' }, 503);
    return respond({ ok: true });
  } catch {
    return respond({ error: 'Leaderboard unavailable' }, 503);
  }
});
