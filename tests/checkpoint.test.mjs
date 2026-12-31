import test from 'node:test';
import assert from 'node:assert/strict';
import { createCheckpointStore } from '../src/checkpoint.mjs';
import { createFixedRecorder, FIXED_DT } from '../src/replay.mjs';
import { choose, createRun, step } from '../src/simulation.mjs';

test('interrupted run restores exact state, and a queued run cannot resume', () => {
  const values = new Map();
  const device = {
    get length() {
      return values.size;
    },
    key: (i) => [...values.keys()][i],
    getItem: (k) => values.get(k),
    setItem: (k, v) => values.set(k, v),
    removeItem: (k) => values.delete(k),
  };
  const player = crypto.randomUUID(),
    id = crypto.randomUUID();
  const run = createRun(2),
    replay = createFixedRecorder(run.seed);
  choose(run);
  replay.add(0);
  for (let i = 0; i < 100; i++) {
    replay.add(FIXED_DT);
    step(run, FIXED_DT);
  }
  assert(!run.dead);
  const first = createCheckpointStore(player, device);
  assert(first.save({ id, ranked: true, trace: replay.checkpoint(), trainModel: 'bramble' }));
  const second = createCheckpointStore(player, device);
  const saved = second.load();
  assert.equal(saved.run.d, run.d);
  assert.equal(saved.run.selection, run.selection);
  assert.equal(saved.run.score, run.score);
  assert.equal(saved.id, id);
  assert.equal(saved.trainModel, 'bramble');
  const other = createCheckpointStore(crypto.randomUUID(), device);
  assert.equal(other.load(), null);
  device.setItem('switchyard-run-v3:' + player + ':' + id, 'queued');
  assert.equal(second.load(), null);
  second.clear(id);
  assert.equal(second.load(), null);
});
