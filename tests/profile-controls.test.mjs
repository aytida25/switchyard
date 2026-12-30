import test from 'node:test';
import assert from 'node:assert/strict';
import { makeProfile, readProfile, storeProfile, formatKm } from '../src/profile.mjs';
import { readControls, saveControls, swipeDirection } from '../src/controls.mjs';

test('profile edits preserve identity and migrate old profile avatars', () => {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  const old = { playerId: 'old-id', nickname: 'Driver' };
  storeProfile(old, storage);
  const current = readProfile(storage);
  assert.equal(current.avatar, 'conductor');
  const next = makeProfile('  Adi  ', 'fox', current);
  assert.deepEqual(next, { playerId: 'old-id', nickname: 'Adi', avatar: 'fox' });
  storeProfile(next, storage);
  assert.deepEqual(readProfile(storage), next);
  assert.throws(() => makeProfile('x', 'fox', current));
  assert.equal(formatKm(17), '1.7 km');
});

test('control preference and directed swipes ignore taps and vertical motions', () => {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  assert.equal(readControls(storage), 'tap');
  saveControls('swipe', storage);
  assert.equal(readControls(storage), 'swipe');
  const start = { x: 150, y: 500 };
  assert.equal(swipeDirection(start, { x: 100, y: 505 }), -1);
  assert.equal(swipeDirection(start, { x: 210, y: 510 }), 1);
  assert.equal(swipeDirection(start, { x: 152, y: 503 }), 0);
  assert.equal(swipeDirection(start, { x: 190, y: 650 }), 0);
});
