import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { choose, createRun, section, step, distanceMeters } from '../src/simulation.mjs';
import { createReplayRecorder, verifyReplay } from '../src/replay.mjs';
import { celebrationStep } from '../src/record.mjs';

function completedRun() {
  const run = createRun(1);
  const trace = createReplayRecorder(run.seed, false);
  function select(side) {
    if (run.selection !== side) {
      choose(run);
      trace.add(0);
    }
  }
  let frames = 0;
  while (!run.dead && frames++ < 10000) {
    const part = section(run.seed, run.target);
    if (run.cleared < 5) select(part.safe || part.cargo || 1);
    else select(part.hazard || part.risk || 1);
    const dt = frames % 2 ? 0.02 : 0.06;
    if (run.cleared === 1 && frames < 250) {
      celebrationStep(run, dt, (delta) => trace.add(delta));
    } else {
      trace.add(dt);
      step(run, dt);
    }
    run.events.length = 0;
  }
  assert(run.dead);
  assert(run.score > 0);
  return { run, proof: trace.complete(run) };
}

test('server recomputes a completed ordinary run, including slow motion', () => {
  const { run, proof } = completedRun();
  assert.deepEqual(verifyReplay(proof), {
    score: run.score,
    stage: run.stage + 1,
    distance: distanceMeters(run),
  });
  assert.equal(verifyReplay({ ...proof, distance: proof.distance + 1 }), null);
  assert.deepEqual(
    verifyReplay({ ...proof, version: 1, distance: undefined }),
    verifyReplay(proof),
  );
  assert.equal(verifyReplay({ ...proof, score: proof.score + 100 }), null);
  assert.equal(verifyReplay({ ...proof, events: proof.events.slice(0, -1) }), null);
  assert.equal(verifyReplay({ ...proof, events: [...proof.events, 0] }), null);
  assert.equal(verifyReplay({ ...proof, version: 0 }), null);
  assert.equal(verifyReplay({ ...proof, events: [1.9] }), null);
});

test('invincible runs and unfinished games cannot produce a submission', () => {
  assert.equal(createReplayRecorder(1, true), null);
  assert.equal(createReplayRecorder(1, false).complete(createRun(1)), null);
});

test('server uses the exact same replay and movement rules as the browser', async () => {
  for (const path of ['simulation.mjs', 'replay.mjs']) {
    const client = await readFile(new URL('../src/' + path, import.meta.url));
    const serverPath = '../supabase/functions/_shared/' + path;
    const server = await readFile(new URL(serverPath, import.meta.url));
    assert.deepEqual(server, client, path);
  }
});

test('a collision without clearing a junction still records verified distance and no points', () => {
  const run = createRun(1);
  const trace = createReplayRecorder(run.seed, false);
  for (let i = 0; i < 1000 && !run.dead; i++) {
    trace.add(0.05);
    step(run, 0.05);
  }
  assert(run.dead);
  assert.equal(run.score, 0);
  const proof = trace.complete(run);
  assert(proof.distance > 0);
  assert.deepEqual(verifyReplay(proof), { score: 0, stage: 1, distance: proof.distance });
});

test('voluntarily ending a live run produces a verified retirement, not a fake crash', () => {
  const run = createRun(1);
  const trace = createReplayRecorder(run.seed, false);
  choose(run);
  trace.add(0);
  for (let i = 0; i < 105; i++) {
    trace.add(0.05);
    step(run, 0.05);
    run.events.length = 0;
  }
  assert(!run.dead);
  const proof = trace.complete(run, true);
  assert.equal(proof.version, 3);
  assert.deepEqual(verifyReplay(proof), {
    score: run.score,
    distance: distanceMeters(run),
    stage: run.stage + 1,
  });
  assert.equal(verifyReplay({ ...proof, version: 2 }), null);
  assert.equal(verifyReplay({ ...proof, score: proof.score + 1 }), null);
});

test('compact replay survives a checkpoint and supports a long deterministic run', async () => {
  const { createFixedRecorder, FIXED_DT, restoreFixedTrace, MAX_FIXED_TICKS } =
    await import('../src/replay.mjs');
  let run = createRun(12345);
  let trace = createFixedRecorder(run.seed);
  for (let i = 0; i < MAX_FIXED_TICKS; i++) {
    const part = section(run.seed, run.target);
    const wanted = part.safe || part.cargo || 1;
    if (run.selection !== wanted) {
      choose(run);
      trace.add(0);
    }
    trace.add(FIXED_DT);
    step(run, FIXED_DT);
    run.events.length = 0;
    assert(!run.dead, 'safe route should survive');
    if (i === 2000) {
      const saved = JSON.parse(JSON.stringify(trace.checkpoint()));
      const restored = restoreFixedTrace(saved);
      assert.equal(restored.d, run.d);
      assert.equal(restored.score, run.score);
      run = restored;
      trace = createFixedRecorder(run.seed, saved);
    }
  }
  const proof = trace.complete(run, true);
  assert.equal(proof.version, 4);
  assert.equal(proof.ticks, MAX_FIXED_TICKS);
  assert(JSON.stringify(proof).length < 100000);
  assert.deepEqual(verifyReplay(proof), {
    score: run.score,
    distance: distanceMeters(run),
    stage: run.stage + 1,
  });
  assert.equal(verifyReplay({ ...proof, ticks: MAX_FIXED_TICKS + 1 }), null);
  assert.equal(verifyReplay({ ...proof, score: proof.score + 1 }), null);
  assert.equal(verifyReplay({ ...proof, switches: [2, 1] }), null);
});
