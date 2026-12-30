import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chooseTrain,
  earnPoints,
  readGarage,
  saveGarage,
  formatPoints,
  formatDistance,
} from '../src/shop.mjs';

test('garage earns normal run points, rejects cheats and persists purchase and selection', () => {
  const data = new Map();
  const storage = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
  let garage = readGarage(storage);
  assert.deepEqual(garage, { balance: 0, owned: ['golden'], selected: 'golden' });
  assert.equal(earnPoints(garage, 100, true), garage);
  assert.equal(chooseTrain(garage, 'bramble').garage, garage);
  garage = earnPoints(garage, 22, false);
  garage = saveGarage(chooseTrain(garage, 'bramble').garage, storage);
  assert.deepEqual(garage, { balance: 7, owned: ['golden', 'bramble'], selected: 'bramble' });
  assert.deepEqual(readGarage(storage), garage);
  garage = chooseTrain(garage, 'golden').garage;
  assert.equal(garage.balance, 7);
  garage = chooseTrain(garage, 'bramble').garage;
  assert.equal(garage.balance, 7);
  assert.equal(garage.selected, 'bramble');
  assert.equal(chooseTrain(garage, 'unknown').garage, garage);
  assert.equal(formatPoints(17), '17 pts');
  assert.equal(formatDistance(1530), '1.53 km');
});
test('invalid saved wallet values, train ids and scores are normalized', () => {
  const storage = {
    getItem: () => JSON.stringify({ balance: -7, owned: ['unknown'], selected: 'unknown' }),
  };
  const garage = readGarage(storage);
  assert.deepEqual(garage, { balance: 0, owned: ['golden'], selected: 'golden' });
  assert.equal(earnPoints(garage, Infinity, false), garage);
});
