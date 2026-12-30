import test from 'node:test';
import assert from 'node:assert/strict';
import { choose, createRun, section, step } from '../src/simulation.mjs';
import { createReplayRecorder } from '../src/replay.mjs';

test('leaderboard endpoint validates keys and replays before writing scores', async (t) => {
  const originalDeno = globalThis.Deno;
  const originalFetch = globalThis.fetch;
  const env = {
    SUPABASE_URL: 'https://example.invalid',
    SUPABASE_PUBLISHABLE_KEYS: JSON.stringify({ default: 'public-test' }),
    SUPABASE_SECRET_KEYS: JSON.stringify({ default: 'private-test' }),
  };
  let handle;
  const calls = [];
  globalThis.Deno = {
    env: { get: (name) => env[name] },
    serve: (handler) => {
      handle = handler;
    },
  };
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response(url.includes('/rpc/') ? '' : '[]', { status: 200 });
  };
  t.after(() => {
    if (originalDeno === undefined) delete globalThis.Deno;
    else globalThis.Deno = originalDeno;
    globalThis.fetch = originalFetch;
  });
  await import('../supabase/functions/leaderboard/index.ts');
  const endpoint = 'https://example.invalid/functions/v1/leaderboard';
  function request(method, key, body, origin = 'https://aytida25.github.io') {
    return new Request(endpoint, {
      method,
      headers: { origin, apikey: key, 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }
  assert.equal((await handle(request('GET', 'wrong'))).status, 401);
  const invalidOrigin = request('GET', 'public-test', undefined, 'https://wrong.invalid');
  assert.equal((await handle(invalidOrigin)).status, 403);
  assert.equal(calls.length, 0);
  const list = await handle(request('GET', 'public-test'));
  assert.deepEqual(await list.json(), { scores: [] });
  assert.equal(calls[0].options.headers.apikey, 'private-test');
  const ranked = await handle(
    new Request(endpoint + '?metric=distance', { headers: { apikey: 'public-test' } }),
  );
  assert.equal(ranked.status, 200);
  assert.match(calls.pop().url, /switchyard_distance_rankings.*order=distance_meters.desc/);

  const run = createRun(1);
  const trace = createReplayRecorder(1, false);
  for (let frame = 0; !run.dead && frame < 10000; frame++) {
    const part = section(run.seed, run.target);
    const side = run.cleared < 2 ? part.safe || 1 : part.hazard || part.risk || 1;
    if (run.selection !== side) {
      choose(run);
      trace.add(0);
    }
    trace.add(0.05);
    step(run, 0.05);
    run.events.length = 0;
  }
  const proof = trace.complete(run);
  assert(proof);
  const payload = {
    playerId: '00000000-0000-4000-8000-000000000000',
    nickname: 'Test player',
    avatar: 'fox',
    proof,
  };
  const fake = { ...payload, proof: { ...proof, score: 9999 } };
  assert.equal((await handle(request('POST', 'public-test', fake))).status, 422);
  assert.equal(calls.length, 1);
  const submitted = await handle(request('POST', 'public-test', payload));
  assert.equal(submitted.status, 200);
  assert.equal(calls.length, 2);
  assert.equal(JSON.parse(calls[1].options.body).p_score, proof.score);
  assert.equal(JSON.parse(calls[1].options.body).p_avatar, 'fox');
  assert(calls[1].url.endsWith('/record_switchyard_run'));
  assert.equal(JSON.parse(calls[1].options.body).p_distance_meters, proof.distance);
  const edit = { playerId: payload.playerId, nickname: 'New name', avatar: 'robot' };
  assert.equal(
    (await handle(request('PATCH', 'public-test', { ...edit, avatar: 'not-an-avatar' }))).status,
    400,
  );
  assert.equal((await handle(request('PATCH', 'public-test', edit))).status, 200);
  assert(calls[2].url.endsWith('/update_switchyard_profile'));
  assert.deepEqual(JSON.parse(calls[2].options.body), {
    p_player_id: payload.playerId,
    p_nickname: 'New name',
    p_avatar: 'robot',
  });
});
