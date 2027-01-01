import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LENGTH,
  START,
  START_SPEED,
  choose,
  createRun,
  crossing,
  section,
  sectionForRun,
  step,
  timedBranch,
} from '../src/simulation.mjs';
import { TRIAL_RAMP_DISTANCE, TRIAL_SPEED_LIMIT, trialSpeed } from '../src/difficulty.mjs';
import { crossingForecast } from '../src/crossingForecast.mjs';
import { FIXED_DT } from '../src/replay.mjs';
import { measurePace } from '../scripts/benchmark-pace.mjs';

test('the faster trial accelerates continuously to a hard ceiling', () => {
  assert.equal(trialSpeed(START), START_SPEED);
  assert.equal(trialSpeed(START + TRIAL_RAMP_DISTANCE), TRIAL_SPEED_LIMIT);
  assert.equal(trialSpeed(1000000), TRIAL_SPEED_LIMIT);
  let previous = START_SPEED;
  for (let distance = START + 1; distance <= START + TRIAL_RAMP_DISTANCE; distance++) {
    const speed = trialSpeed(distance);
    assert(speed >= previous - 1e-10);
    assert(speed - previous < 0.025);
    assert(speed <= TRIAL_SPEED_LIMIT);
    previous = speed;
  }
});

test('varied trial routes preserve a 1.15-second minimum lock interval on 64 seeds', () => {
  for (let seed = 1; seed <= 64; seed++) {
    const run = measurePace(seed, trialSpeed, 100, true);
    assert.equal(run.cleared, 100, 'seed ' + seed);
    assert.equal(run.reason, '', 'seed ' + seed);
    assert(run.shortest >= 1.15, 'seed ' + seed + ': ' + run.shortest);
  }
});

test('paired crossings always leave a readable open window and never change legacy routes', () => {
  for (let seed = 1; seed <= 12; seed++) {
    let duals = 0;
    for (let index = 0; index < 100; index++) {
      const classic = section(seed, index);
      assert.deepEqual(sectionForRun(createRun(seed), index), classic);
      const trial = section(seed, index, true);
      if (!trial.dual) {
        assert(trial.safe || trial.cargo);
        continue;
      }
      duals++;
      assert(index >= 22);
      assert.equal(trial.safe, 0);
      assert.equal(trial.hazard, 0);
      assert.equal(trial.shape, 3);
      const left = timedBranch(trial, -1);
      const right = timedBranch(trial, 1);
      for (let phase = 0; phase < 72; phase++) {
        const t = (phase / 72) * trial.cycle;
        const a = crossing(left, t);
        const b = crossing(right, t);
        assert(!a.blocked || !b.blocked);
        assert(Math.max(Math.abs(a.position), Math.abs(b.position)) >= 2.65);
      }
    }
    assert(duals > 8, 'seed ' + seed);
  }
});

test('paired needles predict the actual collision result on both branches', () => {
  const seed = 2;
  let index = 22;
  while (!section(seed, index, true).dual) index++;
  const part = section(seed, index, true);
  for (const side of [-1, 1]) {
    for (const blocked of [false, true]) {
      const run = createRun(seed, { trialRoute: true });
      run.d = index * LENGTH + part.check - 0.1;
      run.lastLock = index;
      run.lastPass = index - 1;
      run.target = index + 1;
      run.cleared = index;
      run.locks[index] = side;
      if (run.selection !== side) choose(run);
      const gate = timedBranch(part, side);
      const phase = blocked ? 0.25 : 0;
      run.time = (2 + phase - gate.offset) * gate.cycle - 0.1 / trialSpeed(run.d);
      run.speed = trialSpeed(run.d);
      assert.equal(crossingForecast(run, gate).blocked, blocked);
      step(run, FIXED_DT, trialSpeed);
      assert.equal(run.dead, blocked);
      if (blocked) assert.equal(run.reason, 'Crossing train');
      else assert.equal(run.risky, 1);
    }
  }
});
