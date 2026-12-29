import test from 'node:test';
import assert from 'node:assert/strict';
import { musicEvents, midiToHz, LOOP_TICKS, TICK_SECONDS } from '../src/music.mjs';
import { railwayMix } from '../src/sound.mjs';

test('original soundtrack is a seamless repeatable 16-bar score', () => {
  assert.equal(LOOP_TICKS * TICK_SECONDS, 38.4);
  assert.equal(midiToHz(69), 440);
  assert.deepEqual(musicEvents(0), musicEvents(LOOP_TICKS));
  assert.deepEqual(musicEvents(-1), musicEvents(LOOP_TICKS - 1));
  const voices = new Set();
  for (let t = 0; t < LOOP_TICKS; t++)
    for (const e of musicEvents(t)) {
      assert.ok(e.length > 0 && e.velocity > 0 && e.velocity <= 1);
      if (e.voice !== 'brush') assert.ok(e.note >= 25 && e.note <= 90);
      voices.add(e.voice);
    }
  assert.deepEqual(voices, new Set(['bass', 'pluck', 'pad', 'lead', 'brush']));
});
test('rail sounds scale with speed and approaching train distance', () => {
  const slow = railwayMix(5.8, true, 30),
    fast = railwayMix(17.4, true, 3),
    paused = railwayMix(17.4, false, 0);
  assert.ok(fast.rumble > slow.rumble && fast.hiss > slow.hiss);
  assert.ok(fast.clackInterval < slow.clackInterval);
  assert.ok(fast.motorHz > slow.motorHz && fast.passing > slow.passing);
  assert.equal(paused.rumble, 0);
  assert.equal(paused.hiss, 0);
  assert.equal(paused.passing, 0);
  assert.ok(railwayMix(1000, true).clackInterval >= 0.084);
});
