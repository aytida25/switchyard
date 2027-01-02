import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DISTRICT_SPAN,
  TRANSITION_HALF,
  districtTransition,
  mixHex,
  mixPalette,
} from '../src/environment.mjs';
import { CONSIST_OFFSETS } from '../src/consist.mjs';
import { LENGTH, STAGES } from '../src/simulation.mjs';

test('district palette blend is smooth across boundaries including the final-to-first district', () => {
  for (let i = 1; i <= STAGES.length; i++) {
    const boundary = i * DISTRICT_SPAN;
    const before = (i - 1) % STAGES.length;
    const after = i % STAGES.length;
    assert.deepEqual(districtTransition(boundary - TRANSITION_HALF), {
      from: before,
      to: before,
      mix: 0,
    });
    assert.deepEqual(districtTransition(boundary), { from: before, to: after, mix: 0.5 });
    assert.deepEqual(districtTransition(boundary + TRANSITION_HALF), {
      from: after,
      to: after,
      mix: 0,
    });
    let last = 0;
    for (let j = 1; j < 100; j++) {
      const transition = districtTransition(
        boundary - TRANSITION_HALF + (j * TRANSITION_HALF) / 50,
      );
      assert(transition.mix > last && transition.mix < 1);
      last = transition.mix;
    }
  }
  assert.deepEqual(districtTransition(0), { from: 0, to: 0, mix: 0 });
});

test('colours, rgba, and numeric atmosphere properties blend together', () => {
  assert.equal(mixHex('#000000', '#ffffff', 0.5), '#808080');
  assert.equal(mixHex('#00000000', '#ffffffff', 0.5), '#80808080');
  assert.deepEqual(
    mixPalette(
      { sky: '#000000', lamps: ['#000000'], fog: 10 },
      { sky: '#ffffff', lamps: ['#ffffff'], fog: 20 },
      0.5,
    ),
    { sky: '#808080', lamps: ['#808080'], fog: 15 },
  );
});

test('five linked vehicles fit inside a single track section', () => {
  assert.equal(CONSIST_OFFSETS.length, 5);
  assert.equal(CONSIST_OFFSETS[0], 0);
  assert(CONSIST_OFFSETS.at(-1) < LENGTH);
  assert(
    CONSIST_OFFSETS.every(
      (offset, index) =>
        index === 0 || Math.abs(offset - CONSIST_OFFSETS[index - 1] - 3.3) < 0.000001,
    ),
  );
});
