import test from 'node:test';
import assert from 'node:assert/strict';
import { createRun, step } from '../src/simulation.mjs';
import {
  CRASH_DURATION,
  crashPose,
  crashParticles,
  particlePose,
  crashSoundPlan,
} from '../src/crash.mjs';

test('collision records its point and freezes position, speed and score', () => {
  const run = createRun(1);
  for (let i = 0; i < 1000 && !run.dead; i++) step(run, 0.02);
  assert(run.dead);
  assert.equal(run.reason, 'Oncoming train');
  assert.equal(run.score, 0);
  const contact = run.crash;
  assert(contact);
  for (const key of ['playerZ', 'impactZ', 'impactX', 'impactY', 'car', 'direction'])
    assert(Number.isFinite(contact[key]));
  assert.equal(run.events.filter((e) => e.type === 'crash').length, 1);
  assert.equal(run.events.find((e) => e.type === 'crash').contact, contact);
  const frozen = [run.d, run.time, run.speed, run.score];
  step(run, 1);
  assert.deepEqual([run.d, run.time, run.speed, run.score], frozen);
});
test('cinematic timeline is bounded, stable and reduced-motion friendly', () => {
  assert.equal(CRASH_DURATION, 1.3);
  for (const speed of [5.8, 20, 50])
    for (const age of [0, 0.1, 0.4, 0.9, 1.3, 2])
      for (const reduced of [true, false]) {
        const p = crashPose(age, speed, false, -1, reduced);
        for (const part of [p.engine, p.wagon, p.opponent])
          for (const value of Object.values(part))
            assert(Number.isFinite(value) && Math.abs(value) < 2);
        if (reduced)
          for (const key of ['cameraMix', 'shakeX', 'shakeY', 'shakeZ']) assert.equal(p[key], 0);
      }
  assert.deepEqual(crashPose(2), crashPose(CRASH_DURATION));
  assert(crashPose(0.7).engine.x > 0);
  assert(crashPose(0.7, 5.8, false, -1).engine.x < 0);
});
test('spark and debris particles are deterministic with fewer in reduced motion', () => {
  const particles = crashParticles(17);
  assert.deepEqual(particles, crashParticles(17));
  assert.equal(particles.length, 56);
  assert(crashParticles(17, true).length < particles.length);
  for (const p of particles)
    for (const t of [0, 0.25, 0.5, 0.95, 1.3]) {
      const pose = particlePose(p, t);
      if (pose) for (const v of Object.values(pose)) assert(Number.isFinite(v));
    }
  assert(particles.some((p) => particlePose(p, 0.25)));
});
test('crash cues contain impact, descending metal squeal and settling debris within timeline', () => {
  for (const reason of ['Oncoming train', 'Crossing train'])
    for (const speed of [5.8, 20, 50]) {
      const plan = crashSoundPlan(speed, reason);
      assert(plan.some((e) => e.kind === 'noise' && e.at === 0 && e.freq < 300));
      assert(plan.some((e) => e.kind === 'tone' && e.freq > 1000 && e.endFreq < e.freq));
      assert(plan.some((e) => e.at > 0.7 && e.kind === 'noise'));
      for (const e of plan) {
        assert(e.at >= 0);
        assert(e.duration > 0);
        assert(e.at + e.duration < CRASH_DURATION);
        assert(e.volume > 0 && e.volume < 0.5);
        assert(e.endFreq > 0);
      }
    }
});
