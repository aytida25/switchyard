import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GRAPHICS,
  GRAPHICS_KEY,
  GRAPHICS_OPTIONS,
  normalizeGraphics,
  readGraphics,
  saveGraphics,
} from '../src/graphicsSettings.mjs';

test('graphics preserve default particle effects and leave new GPU effects off', () => {
  assert.equal(GRAPHICS_OPTIONS.length, 10);
  assert.deepEqual(
    Object.keys(DEFAULT_GRAPHICS).filter((key) => DEFAULT_GRAPHICS[key]),
    ['particles'],
  );
  assert.deepEqual(normalizeGraphics(null), DEFAULT_GRAPHICS);
  assert.deepEqual(normalizeGraphics({ ao: 'on', particles: false, invalid: true }), {
    ...DEFAULT_GRAPHICS,
    particles: false,
  });
});

test('graphics save independently and safely restore using local storage', () => {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  const settings = saveGraphics({ ao: true, hdri: true, particles: false }, storage);
  assert.deepEqual(readGraphics(storage), settings);
  assert.equal(settings.reflection, false);
  data.set(GRAPHICS_KEY, '{');
  assert.deepEqual(readGraphics(storage), DEFAULT_GRAPHICS);
  const unavailable = {
    getItem() {
      throw new Error();
    },
    setItem() {
      throw new Error();
    },
  };
  assert.deepEqual(readGraphics(unavailable), DEFAULT_GRAPHICS);
  assert.equal(saveGraphics({ fog: true }, unavailable).fog, true);
});
