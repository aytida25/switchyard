import test from 'node:test';
import assert from 'node:assert/strict';
import { createRun, step } from '../src/simulation.mjs';
import { createReplayRecorder, createFixedRecorder, FIXED_DT } from '../src/replay.mjs';

test('progress API verifies an unnamed run, hashes secrets and sends only verified metrics', async (t) => {
  const oldDeno = globalThis.Deno,
    oldFetch = globalThis.fetch;
  const env = {
    SUPABASE_URL: 'https://example.invalid',
    SUPABASE_PUBLISHABLE_KEYS: JSON.stringify({ default: 'public' }),
    SUPABASE_SECRET_KEYS: JSON.stringify({ default: 'private' }),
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
    const body = options.body ? JSON.parse(options.body) : {};
    if (body.p_action === 'authorize') return new Response(JSON.stringify({ ok: true }));
    return new Response(
      url.includes('/rpc/')
        ? JSON.stringify({ profile: { nickname: '' }, garage: {}, revision: 0 })
        : '[]',
    );
  };
  t.after(() => {
    if (oldDeno === undefined) delete globalThis.Deno;
    else globalThis.Deno = oldDeno;
    globalThis.fetch = oldFetch;
  });
  await import('../supabase/functions/progress/index.ts');
  const playerId = crypto.randomUUID(),
    runId = crypto.randomUUID(),
    secret = 'a'.repeat(64);
  const send = (body, apikey = 'public') =>
    handle(
      new Request('https://example.invalid/functions/v1/progress', {
        method: 'POST',
        headers: { apikey, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
    );
  assert.equal((await send({ action: 'open', playerId, secret }, 'wrong')).status, 401);
  assert.equal((await send({ action: 'open', playerId, secret: 'wrong' })).status, 401);
  assert.equal(calls.length, 0);
  assert.equal((await send({ action: 'open', playerId, secret })).status, 200);
  const request = JSON.parse(calls.at(-1).options.body);
  assert.notEqual(request.p_secret_hash, secret);
  assert.match(request.p_secret_hash, /^[a-f0-9]{64}$/);
  const run = createRun(1),
    recorder = createReplayRecorder(1, false);
  while (!run.dead) {
    recorder.add(0.05);
    step(run, 0.05);
    run.events.length = 0;
  }
  const proof = recorder.complete(run);
  assert.equal(
    (await send({ action: 'run', playerId, secret, runId, proof: { ...proof, score: 99 } })).status,
    422,
  );
  assert.equal((await send({ action: 'run', playerId, secret, runId, proof })).status, 200);
  const submitted = JSON.parse(calls.at(-1).options.body);
  assert.equal(submitted.p_data.points, 0);
  assert.equal(submitted.p_data.distance, proof.distance);
  assert.equal(submitted.p_data.runId, runId);
  assert.match(submitted.p_data.proofHash, /^[a-f0-9]{64}$/);
  assert.equal(submitted.p_data.proof, undefined);
  assert.equal(
    (await send({ action: 'profile', playerId, secret, nickname: 'Rail Ace', avatar: 'fox' }))
      .status,
    200,
  );
  assert.equal(
    (await send({ action: 'purchase', playerId, secret, trainId: 'unknown' })).status,
    400,
  );
  const fixed = createRun(55),
    compact = createFixedRecorder(fixed.seed);
  while (!fixed.dead) {
    compact.add(FIXED_DT);
    step(fixed, FIXED_DT);
    fixed.events.length = 0;
  }
  const fixedProof = compact.complete(fixed);
  assert.equal(
    (await send({ action: 'run', playerId, secret, runId, proof: fixedProof })).status,
    200,
  );
  const fixedRequest = JSON.parse(calls.at(-1).options.body);
  assert.equal(fixedRequest.p_data.version, 4);
  assert.equal(fixedRequest.p_data.seed, 55);
  assert.equal(fixedRequest.p_data.ticks, fixedProof.ticks);
  assert.equal(JSON.parse(calls.at(-2).options.body).p_action, 'authorize');
  assert.equal((await send({ action: 'issue', playerId, secret })).status, 200);
  const issuance = JSON.parse(calls.at(-1).options.body);
  assert.equal(issuance.p_action, 'issue');
  assert.match(issuance.p_data.runId, /^[a-f0-9-]{36}$/);
  assert(Number.isInteger(issuance.p_data.seed));
  const list = await handle(
    new Request('https://example.invalid/functions/v1/progress', { headers: { apikey: 'public' } }),
  );
  assert.equal(list.status, 200);
  assert.match(calls.at(-1).url, /select=nickname,avatar,distance_meters,stage,achieved_at/);
});
