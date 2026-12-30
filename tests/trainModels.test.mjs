import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createTrainModel, animateTrainModel, TRAFFIC_MODELS } from '../src/trainModels.mjs';

test('all fleet meshes fit the existing loading gauge and consist spacing', () => {
  for (const kind of ['golden', 'ironhaul', 'silverline', 'express', 'ember', 'bramble']) {
    for (const car of [false, true]) {
      const train = createTrainModel(kind, { car });
      // Smoke is intentionally outside the solid loading gauge; exclude it.
      for (const puff of train.children.filter((x) => x.name === 'smoke')) train.remove(puff);
      const bounds = new THREE.Box3().setFromObject(train),
        size = bounds.getSize(new THREE.Vector3());
      assert.ok(size.x < 1.9, kind + ' width ' + size.x);
      assert.ok(size.z < (car ? 3.2 : 3.34), kind + ' length ' + size.z);
      assert.ok(size.y < 2.2, kind + ' height ' + size.y);
      assert.ok(bounds.min.y >= 0, kind + ' below rail ' + bounds.min.y);
      assert.equal(
        train.children.filter((x) => x.name === 'axle').length,
        ['ember', 'bramble'].includes(kind) && !car ? 3 : 2,
      );
    }
  }
});
test('fleet shares geometry but wheel rotation is independent', () => {
  const l = createTrainModel('golden'),
    r = createTrainModel('golden');
  assert.equal(l.children[0].geometry, r.children[0].geometry);
  const a = l.getObjectByName('axle'),
    b = r.getObjectByName('axle');
  animateTrainModel(l, 1, 1);
  assert.ok(a.rotation.x < 0);
  assert.ok(b.rotation.x === 0);
  assert.ok(l.children.find((x) => x.name === 'smoke').visible);
  animateTrainModel(l, 2, 2, false);
  assert.equal(l.children.find((x) => x.name === 'smoke').visible, false);
  assert.equal(TRAFFIC_MODELS.freight, 'ironhaul');
});
