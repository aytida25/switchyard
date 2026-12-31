import { validFixedTrace, verifyReplay } from '../_shared/replay.mjs';

const origins = new Set([
  'https://aytida25.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const token = /^[a-f0-9]{64}$/;
const avatars = new Set(['conductor', 'engineer', 'steam', 'express', 'fox', 'robot']);
const fleet = new Set(['golden', 'bramble', 'ironhaul', 'silverline', 'ember', 'express']);
const maxBytes = 2_500_000;

function namedKeys(variable: string): Record<string, string> {
  try {
    return JSON.parse(Deno.env.get(variable) ?? '{}');
  } catch {
    return {};
  }
}

async function digest(value: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin');
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin':
      origin && origins.has(origin) ? origin : 'https://aytida25.github.io',
    'Access-Control-Allow-Headers': 'apikey, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    Vary: 'Origin',
  };
  const respond = (value: unknown, status = 200) =>
    new Response(JSON.stringify(value), { status, headers });
  if (origin && !origins.has(origin)) return respond({ error: 'Origin not allowed' }, 403);
  if (request.method === 'OPTIONS') return respond(null, 200);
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
  if (!url || !key) return respond({ error: 'Progress service unavailable' }, 503);
  const dbHeaders: Record<string, string> = { apikey: key, 'Content-Type': 'application/json' };
  if (!secret) dbHeaders.Authorization = 'Bearer ' + key;
  try {
    if (request.method === 'GET') {
      const result = await fetch(
        url +
          '/rest/v1/switchyard_progress_rankings?select=nickname,avatar,distance_meters,stage,achieved_at&order=distance_meters.desc,achieved_at.asc,player_id.asc&limit=10',
        { headers: dbHeaders },
      );
      if (!result.ok) return respond({ error: 'Leaderboard unavailable' }, 503);
      return respond({ scores: await result.json() });
    }
    if (request.method !== 'POST') return respond({ error: 'Method not allowed' }, 405);
    if (Number(request.headers.get('content-length')) > maxBytes)
      return respond({ error: 'Run too large' }, 413);
    const reader = request.body?.getReader();
    if (!reader) return respond({ error: 'Invalid request' }, 400);
    const decoder = new TextDecoder();
    let raw = '',
      bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return respond({ error: 'Run too large' }, 413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return respond({ error: 'Invalid request' }, 400);
    }
    if (
      !body ||
      typeof body.playerId !== 'string' ||
      !uuid.test(body.playerId) ||
      typeof body.secret !== 'string' ||
      !token.test(body.secret)
    )
      return respond({ error: 'Invalid player credentials' }, 401);
    const action = body.action;
    const secretHash = await digest(body.secret);
    async function rpc(action: string, data: Record<string, unknown>) {
      const result = await fetch(url + '/rest/v1/rpc/switchyard_progress_v2', {
        method: 'POST',
        headers: dbHeaders,
        body: JSON.stringify({
          p_player_id: body.playerId,
          p_secret_hash: secretHash,
          p_action: action,
          p_data: data,
        }),
      });
      if (!result.ok) throw new Error('Progress service unavailable');
      return await result.json();
    }
    let data: Record<string, unknown> = {};
    if (action === 'open') {
      const old = body.legacyGarage;
      data = {
        clientVersion: body.clientVersion,
        legacyBalance: Number.isSafeInteger(old?.balance)
          ? Math.min(10000, Math.max(0, old.balance))
          : 0,
        legacyOwned: Array.isArray(old?.owned)
          ? old.owned.filter((id: string) => fleet.has(id)).slice(0, 6)
          : [],
        legacySelected: fleet.has(old?.selected) ? old.selected : 'golden',
      };
    } else if (action === 'profile') {
      const name = typeof body.nickname === 'string' ? body.nickname.trim() : null;
      if (
        name === null ||
        (name !== '' &&
          (name.length < 2 || name.length > 20 || /[\u0000-\u001f\u007f]/.test(name))) ||
        !avatars.has(body.avatar)
      )
        return respond({ error: 'Invalid profile' }, 400);
      data = { nickname: name, avatar: body.avatar };
    } else if (action === 'purchase') {
      if (!fleet.has(body.trainId)) return respond({ error: 'Unknown train' }, 400);
      data = { trainId: body.trainId };
    } else if (action === 'issue') {
      data = { runId: crypto.randomUUID(), seed: crypto.getRandomValues(new Uint32Array(1))[0] };
    } else if (action === 'run') {
      if (typeof body.runId !== 'string' || !uuid.test(body.runId))
        return respond({ error: 'Invalid run ID' }, 400);
      const proof = body.proof;
      if (
        !proof ||
        ![1, 2, 3, 4].includes(proof.version) ||
        (proof.version === 4 && !validFixedTrace(proof))
      )
        return respond({ error: 'Run could not be verified' }, 422);
      const claim = {
        runId: body.runId,
        version: proof.version,
        seed: proof.seed,
        ticks: proof.ticks,
      };
      // Authenticate and rate-limit before doing potentially expensive simulation.
      const authorization = await rpc('authorize', claim);
      if (authorization?.error)
        return respond({ error: authorization.error }, authorization.status || 400);
      if (authorization?.ok !== true)
        return respond({ error: 'Progress service unavailable' }, 503);
      const verified = verifyReplay(proof);
      if (!verified) return respond({ error: 'Run could not be verified' }, 422);
      // Canonical input digest prevents the same exact trace being rewarded
      // again under a fresh run ID, including reordering JSON fields.
      const proofHash = await digest(
        JSON.stringify(
          proof.version === 4
            ? [4, proof.seed, proof.ticks, proof.switches]
            : [proof.seed, proof.events],
        ),
      );
      data = {
        ...claim,
        proofHash,
        points: verified.score,
        distance: verified.distance,
        stage: verified.stage,
      };
    } else if (action !== 'state') {
      return respond({ error: 'Unknown action' }, 400);
    }
    const snapshot = await rpc(action, data);
    if (snapshot?.error) return respond({ error: snapshot.error }, snapshot.status || 400);
    return respond(snapshot);
  } catch {
    return respond({ error: 'Progress service unavailable' }, 503);
  }
});
