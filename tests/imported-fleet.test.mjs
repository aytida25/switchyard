import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { IMPORTED_FLEET, modelScale } from '../src/importedFleet.mjs';

test('every rolling stock asset is a complete, verified local glTF model', () => {
  const folder = new URL('../public/models/kenney/', import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL('manifest.json', folder), 'utf8'));
  assert.equal(manifest.license, 'CC0-1.0');
  assert.equal(manifest.models.length, 12);
  assert.equal(manifest.textures.length, 1);
  for (const entry of manifest.textures) {
    const buffer = readFileSync(new URL(entry.file, folder));
    assert.equal(buffer.length, entry.bytes);
    assert.equal(createHash('sha256').update(buffer).digest('hex'), entry.sha256);
    assert.equal(buffer.toString('ascii', 1, 4), 'PNG');
  }
  assert.equal(new Set(Object.values(IMPORTED_FLEET).flat()).size, 12);
  for (const name of Object.values(IMPORTED_FLEET).flat()) {
    const file = name + '.glb';
    const entry = manifest.models.find((record) => record.file === file);
    assert(entry);
    const buffer = readFileSync(new URL(file, folder));
    assert.equal(buffer.length, entry.bytes);
    assert.equal(createHash('sha256').update(buffer).digest('hex'), entry.sha256);
    assert.equal(buffer.toString('ascii', 0, 4), 'glTF');
    assert.equal(buffer.readUInt32LE(4), 2);
    assert.equal(buffer.readUInt32LE(8), buffer.length);
    const gltf = JSON.parse(buffer.toString('utf8', 20, 20 + buffer.readUInt32LE(12)));
    assert(gltf.meshes.length && gltf.images.length);
    for (const image of gltf.images) {
      assert(manifest.textures.some((entry) => entry.file === image.uri));
    }
  }
  const size = { x: 2, y: 3, z: 5 };
  const scale = modelScale(size, true);
  assert(scale > 0 && scale * size.z <= 3.12 && scale * size.x <= 1.82 && scale * size.y <= 2.12);
});
