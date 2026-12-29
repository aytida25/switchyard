import test from 'node:test';
import assert from 'node:assert/strict';
import {
  recordUpdate,
  celebrationStep,
  recordCamera,
  recordParticles,
  recordSoundPlan,
  RECORD_DURATION,
} from '../src/record.mjs';
import { cameraPlan } from '../src/camera.mjs';
import { createRun, choose, step, section, LENGTH } from '../src/simulation.mjs';

test('ties do not celebrate; improvements persist and the full event occurs only once per run', () => {
  assert.deepEqual(recordUpdate(4, false, 4), { best: 4, broke: false, celebrate: false });
  assert.deepEqual(recordUpdate(4, false, 7), { best: 7, broke: true, celebrate: true });
  assert.deepEqual(recordUpdate(7, true, 8), { best: 8, broke: true, celebrate: false });
  assert.deepEqual(recordUpdate(8, false, 9), { best: 9, broke: true, celebrate: true });
  assert(recordUpdate(0, false, 1).celebrate);
});
test('protected slow motion never skips score, locks a new fork or causes a collision', () => {
  for (let seed = 1; seed <= 8; seed++) {
    const run = createRun(seed);
    let tested = 0;
    while (run.cleared < 23 && !run.dead) {
      const p = section(seed, run.target),
        wanted = p.cargo || p.safe || 1;
      if (wanted !== run.selection) choose(run);
      step(run, 0.05);
      if (run.events.some((e) => e.type === 'clear')) {
        const before = {
          score: run.score,
          d: run.d,
          lock: run.lastLock,
          pass: run.lastPass,
          stage: run.stage,
          time: run.time,
        };
        for (let t = 0; t < RECORD_DURATION; t += 0.05) celebrationStep(run, 0.05);
        assert(!run.dead);
        assert.equal(run.score, before.score);
        assert.equal(run.lastLock, before.lock);
        assert.equal(run.lastPass, before.pass);
        assert.equal(run.stage, before.stage);
        assert(run.d >= before.d && run.d - before.d <= RECORD_DURATION * 1.65 + 0.1);
        assert(run.time >= before.time);
        tested++;
      }
      run.events.length = 0;
    }
    assert.equal(tested, 23);
    assert(!run.dead);
  }
});
test('late or extremely fast celebration reserves the approach to the next fork', () => {
  const run = createRun(9),
    p = section(9, 125);
  run.target = 125;
  run.d = 125 * LENGTH + p.fork - 0.5;
  run.lastLock = 124;
  run.lastPass = 124;
  const d = run.d;
  assert.equal(celebrationStep(run, 0.07), 0);
  assert.equal(run.d, d);
});
test('hero camera blends in and out; respects steady and reduced motion', () => {
  const run = createRun(1);
  choose(run);
  while (run.lastPass < 0) step(run, 0.05);
  for (const aspect of [0.45, 1.5]) {
    const base = cameraPlan(run, aspect),
      hero = recordCamera(run, aspect, base, 0.9);
    assert(hero.y < base.y);
    assert(Number.isFinite(hero.x));
    assert.notEqual(hero.lookZ, base.lookZ);
    assert.deepEqual(recordCamera(run, aspect, base, RECORD_DURATION), base);
    assert.deepEqual(recordCamera(run, aspect, base, 0.9, true), base);
    assert.deepEqual(recordCamera(run, aspect, base, 0.9, false, true), base);
  }
});
test('confetti and whistle effects are finite, bounded and synchronized', () => {
  for (const age of [-1, 0, 0.2, 0.5, 1.2, 2.24, 2.25]) {
    const p = recordParticles(1, age);
    assert.deepEqual(p, recordParticles(1, age));
    assert(
      p.filter((i) => i.kind === 0).length <= 36 && p.filter((i) => i.kind === 1).length <= 12,
    );
    assert(p.every((i) => Object.values(i).every(Number.isFinite)));
  }
  assert(recordParticles(1, 0.5).some((i) => i.kind === 1));
  assert(recordParticles(1, 0.5, true).length < recordParticles(1, 0.5).length);
  const plan = recordSoundPlan(),
    pulses = plan.filter((e) => e.kind === 'noise');
  assert.equal(pulses.length, 2);
  assert(pulses[0].at + pulses[0].duration < pulses[1].at);
  for (const e of plan)
    assert(e.at >= 0 && e.at + e.duration < RECORD_DURATION && e.freq > 0 && e.volume > 0);
});
