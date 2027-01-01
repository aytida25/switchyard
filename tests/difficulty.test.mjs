import test from 'node:test';
import assert from 'node:assert/strict';
import { START, START_SPEED, speedForProgress } from '../src/simulation.mjs';
import { TRIAL_RAMP_DISTANCE, TRIAL_SPEED_LIMIT, trialSpeed } from '../src/difficulty.mjs';
import { measurePace } from '../scripts/benchmark-pace.mjs';

test('trial accelerates continuously from the existing starting pace to a hard ceiling', () => {
  assert.equal(trialSpeed(START), START_SPEED);
  assert.equal(trialSpeed(START + TRIAL_RAMP_DISTANCE), TRIAL_SPEED_LIMIT);
  assert.equal(trialSpeed(1000000), TRIAL_SPEED_LIMIT);
  let previous = START_SPEED;
  for (let distance = START + 1; distance <= START + TRIAL_RAMP_DISTANCE; distance++) {
    const speed = trialSpeed(distance);
    assert(speed >= previous);
    assert(speed - previous < 0.015);
    assert(speed <= speedForProgress(distance, 0));
    previous = speed;
  }
});

test('candidate preserves a 1.5-second lock interval on 32 real seeded routes', () => {
  for (let seed = 1; seed <= 32; seed++) {
    const run = measurePace(seed, trialSpeed);
    assert.equal(run.cleared, 100, 'seed ' + seed);
    assert.equal(run.reason, '', 'seed ' + seed);
    assert(run.shortest >= 1.5, 'seed ' + seed + ': ' + run.shortest);
  }
});
