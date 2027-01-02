// Original CC0 Kenney Train Kit meshes, bundled on the same origin as the game.
// Procedural rolling stock is kept as a synchronous fallback on slow devices.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const IMPORTED_FLEET = Object.freeze({
  golden: ['train-diesel-a', 'train-carriage-box'],
  ironhaul: ['train-diesel-box-a', 'train-carriage-container-red'],
  silverline: ['train-electric-city-a', 'train-electric-city-b'],
  express: ['train-electric-bullet-a', 'train-electric-bullet-b'],
  ember: ['train-locomotive-a', 'train-locomotive-passenger-a'],
  bramble: ['train-locomotive-b', 'train-locomotive-passenger-b'],
});

export function modelScale(size, car) {
  return Math.min(1.82 / size.x, 2.12 / size.y, (car ? 3.12 : 3.24) / size.z);
}

export function createImportedFleet() {
  const loader = new GLTFLoader();
  const entries = new Map();
  const resources = new Set();
  let disposed = false;
  let clearcoat = false;
  function prepare(gltf, car) {
    const original = gltf.scene;
    const wrapper = new THREE.Group();
    original.rotation.y = Math.PI;
    original.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(original);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    if (![size.x, size.y, size.z].every((n) => Number.isFinite(n) && n > 0)) {
      throw new Error('Invalid rolling stock bounds');
    }
    const scale = modelScale(size, car);
    original.scale.setScalar(scale);
    original.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    const materials = new Map();
    original.traverse((mesh) => {
      if (!mesh.isMesh) return;
      mesh.userData.importedAsset = true;
      resources.add(mesh.geometry);
      const source = mesh.material;
      if (!materials.has(source)) {
        const material = new THREE.MeshPhysicalMaterial({
          map: source.map,
          color: source.color,
          roughness: 0.58,
          metalness: 0.12,
          clearcoat: clearcoat ? 0.85 : 0,
          clearcoatRoughness: 0.2,
        });
        if (source.map) resources.add(source.map);
        resources.add(material);
        materials.set(source, material);
        source.dispose();
      }
      mesh.material = materials.get(source);
      mesh.castShadow = mesh.receiveShadow = true;
    });
    wrapper.add(original);
    wrapper.name = 'imported-body';
    // The steam models have individual wheel meshes; the other models use
    // complete bogie meshes which must not tumble around their centres.
    wrapper.userData.radius = 0.27 * scale;
    return wrapper;
  }

  function request(name, car) {
    if (entries.has(name)) return entries.get(name);
    const entry = { template: null, failed: false };
    entries.set(name, entry);
    const url = (import.meta.env?.BASE_URL ?? './') + 'models/kenney/' + name + '.glb';
    loader
      .loadAsync(url)
      .then((gltf) => {
        if (disposed) {
          gltf.scene.traverse((mesh) => {
            if (mesh.isMesh) {
              mesh.geometry.dispose();
              mesh.material.map?.dispose();
              mesh.material.dispose();
            }
          });
          return;
        }
        entry.template = prepare(gltf, car);
      })
      .catch(() => {
        entry.failed = true;
      });
    return entry;
  }

  function apply(model, distance) {
    const { kind, car } = model.userData;
    const name = (IMPORTED_FLEET[kind] ?? IMPORTED_FLEET.golden)[car ? 1 : 0];
    const entry = request(name, car);
    if (!entry.template || disposed) return false;
    let body = model.getObjectByName('imported-body');
    if (!body) {
      body = entry.template.clone(true);
      for (const child of model.children) if (child.name !== 'smoke') child.visible = false;
      model.add(body);
    }
    body.traverse((part) => {
      if (/^wheel(?:_?\d+)?$/i.test(part.name)) {
        part.rotation.x = distance / (body.userData.radius * model.scale.x);
      }
    });
    return true;
  }

  function setClearcoat(enabled) {
    if (enabled === clearcoat) return;
    clearcoat = enabled;
    for (const resource of resources) {
      if (!resource.isMeshPhysicalMaterial) continue;
      resource.clearcoat = enabled ? 0.85 : 0;
      resource.needsUpdate = true;
    }
  }
  function dispose() {
    disposed = true;
    for (const resource of resources) resource.dispose();
    resources.clear();
    entries.clear();
  }
  return { apply, setClearcoat, dispose };
}
