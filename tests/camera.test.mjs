import assert from 'node:assert/strict';
import test from 'node:test';
import { cameraPlan } from '../src/camera.mjs';
import { createRun, section, LENGTH } from '../src/simulation.mjs';
test('overview before a decision and after a wrong choice', () => {
  const run = createRun(1);
  for (let i = 0; i < 40; i++) {
    const p = section(1, i);
    run.target = i;
    run.d = i * LENGTH + p.fork - 2;
    run.lastPass = i - 1;
    assert.equal(cameraPlan(run, 0.45).scenic, 0);
    run.target = i + 1;
    run.lastLock = i;
    run.locks[i] = p.hazard || p.risk || 1;
    run.d = i * LENGTH + p.check - 1;
    assert.equal(cameraPlan(run, 1.7).scenic, 0);
  }
});
test('safe pass has gentle dynamic angle, wider cinematic mode and steady mode', () => {
  const run = createRun(1),
    p = section(1, 0);
  run.d = p.check;
  run.lastPass = 0;
  run.target = 1;
  run.lastLock = 0;
  run.locks[0] = p.safe;
  const dynamic = cameraPlan(run, 1.6, 'dynamic'),
    cinematic = cameraPlan(run, 1.6, 'cinematic');
  assert(dynamic.scenic > 0 && dynamic.angle <= 17);
  assert(cinematic.angle > dynamic.angle && cinematic.angle <= 27);
  assert.equal(cameraPlan(run, 1.6, 'steady').scenic, 0);
  run.speed = 20;
  assert.equal(cameraPlan(run, 1.6, 'dynamic').scenic, 0);
});
test('portrait framing and camera returns before the next decision', () => {
  const run = createRun(1),
    por = cameraPlan(run, 0.45),
    land = cameraPlan(run, 1.7);
  assert(por.y > land.y && por.z > land.z && por.fov > land.fov);
  run.target = 1;
  run.lastLock = 0;
  run.locks[0] = 1;
  run.lastPass = 0;
  run.d = LENGTH + section(1, 1).fork - 2;
  assert.equal(cameraPlan(run, 0.45).scenic, 0);
});

test('overhead camera is closer to the train and pulls up for speed and junctions', () => {
  const run = createRun(1);
  const steady = cameraPlan(run, 0.5, 'steady');
  const overhead = cameraPlan(run, 0.5, 'overhead');
  assert(overhead.z < steady.z && overhead.y > overhead.z);
  assert(overhead.overview && overhead.scenic === 0);
  run.speed = 25;
  const fast = cameraPlan(run, 0.5, 'overhead');
  assert(fast.y > overhead.y && fast.lookZ < overhead.lookZ);
});
