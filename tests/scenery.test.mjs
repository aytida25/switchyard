import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { buildScenery, DISTRICTS } from '../src/scenery.mjs';
import { section } from '../src/simulation.mjs';

test('districts use distinct light palettes and valid batched geometry', () => {
  assert.equal(new Set(DISTRICTS.map((p) => p.sky)).size, 4);
  for (const index of [-2, 0, 4, 10, 20, 30, 40]) {
    const g = new THREE.Group(),
      part = section(1, index),
      meta = buildScenery(g, index, part, 1);
    assert.equal(meta.theme, part?.stage.theme ?? 0);
    assert.ok(g.children.length <= 9, 'district must stay batched');
    let instances = 0;
    for (const mesh of g.children) {
      assert.ok(mesh.isInstancedMesh);
      instances += mesh.count;
      const a = mesh.instanceMatrix.array;
      assert.ok(a.every(Number.isFinite));
      assert.ok(mesh.instanceColor.array.every(Number.isFinite));
      mesh.computeBoundingBox();
      assert.ok(mesh.boundingBox.min.y >= -13);
      mesh.dispose();
    }
    assert.ok(instances > 50 && instances < 1100, 'bounded scenery instance count: ' + instances);
  }
});
test('district generation is deterministic for repeated chunks', () => {
  const a = new THREE.Group(),
    b = new THREE.Group(),
    p = section(11, 31);
  buildScenery(a, 31, p, 11);
  buildScenery(b, 31, p, 11);
  assert.equal(a.children.length, b.children.length);
  a.children.forEach((x, i) => {
    assert.deepEqual(x.instanceMatrix.array, b.children[i].instanceMatrix.array);
    x.dispose();
    b.children[i].dispose();
  });
});
