import * as THREE from 'three';
import { createGraphicsEffects } from './graphics3d.mjs';
import { createImportedFleet } from './importedFleet.mjs';
import { CONSIST_OFFSETS } from './consist.mjs';
import { districtTransition } from './environment.mjs';
import { DEFAULT_GRAPHICS } from './graphicsSettings.mjs';
import {
  LENGTH,
  section,
  sectionForRun,
  timedBranch,
  railX,
  crossing,
  trainX,
  trainY,
  railY,
  opponent,
  incomingPose,
} from './simulation.mjs';
import { cameraPlan } from './camera.mjs';
import { CROSSING_ARCS, crossingForecast } from './crossingForecast.mjs';
import {
  crashPose,
  crashParticles,
  particlePose,
  CRASH_DURATION,
  ghostWreckPose,
} from './crash.mjs';
import { recordCamera, recordParticles } from './record.mjs';
import { createTrainModel, animateTrainModel, TRAFFIC_MODELS } from './trainModels.mjs';

import {
  buildScenery,
  districtPalette,
  DISTRICTS as PALETTES,
  GHOST_DISTRICT,
} from './scenery.mjs';
const noise = (i, j = 0, k = 0) => {
  const n = Math.sin(i * 127.13 + j * 311.77 + k * 74.21) * 43758.5453;
  return n - Math.floor(n);
};
const color = (x) => new THREE.Color(x);
const shared = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cone: new THREE.ConeGeometry(1, 1, 6),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 10),
  rock: new THREE.DodecahedronGeometry(1, 0),
  sphere: new THREE.SphereGeometry(1, 10, 8),
  wheel: new THREE.CylinderGeometry(1, 1, 1, 12),
};
const materials = new Map();
function mat(value, emissive = false) {
  const key = value + ':' + emissive;
  if (!materials.has(key))
    materials.set(
      key,
      emissive
        ? new THREE.MeshBasicMaterial({ color: value })
        : new THREE.MeshStandardMaterial({ color: value, roughness: 0.86, metalness: 0 }),
    );
  return materials.get(key);
}
function object(group, geometry, material, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.y = ry;
  group.add(m);
  return m;
}
const box = (g, c, x, y, z, w, h, d, a = 0, glow = false) =>
  object(g, shared.box, mat(c, glow), x, y, z, w, h, d, a);
const cyl = (g, c, x, y, z, w, h, d = w) => object(g, shared.cylinder, mat(c), x, y, z, w, h, d);
function ribbon(g, points, width, y, material, owned) {
  const vertices = [],
    idx = [];
  for (let j = 0; j < points.length; j++) {
    const p = points[j],
      prev = points[Math.max(0, j - 1)],
      next = points[Math.min(points.length - 1, j + 1)];
    const dx = next.x - prev.x,
      dz = next.z - prev.z,
      mag = Math.hypot(dx, dz) || 1;
    const nx = -dz / mag,
      nz = dx / mag;
    vertices.push(
      p.x + nx * width * 0.5,
      y + (p.y || 0),
      p.z + nz * width * 0.5,
      p.x - nx * width * 0.5,
      y + (p.y || 0),
      p.z - nz * width * 0.5,
    );
    if (j) {
      const n = j * 2;
      idx.push(n - 2, n, n - 1, n - 1, n, n + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  owned.push(geo);
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = !material.isMeshBasicMaterial;
  g.add(mesh);
  return mesh;
}
function sample(part, side, from, to, offset = 0) {
  const n = Math.max(2, Math.ceil((to - from) * 4));
  return Array.from({ length: n + 1 }, (_, j) => {
    const d = from + ((to - from) * j) / n,
      dx = part ? (railX(d + 0.02, side, part) - railX(d - 0.02, side, part)) / 0.04 : 0,
      norm = Math.hypot(1, dx);
    return {
      x: (part ? railX(d, side, part) : 0) + offset / norm,
      y: railY(d, side, part),
      z: -d + (offset * dx) / norm,
    };
  });
}
function tracks(g, p, owned) {
  const paths = p
    ? [
        [0, 0, p.fork],
        [1, p.fork, 24.6],
        [-1, p.fork, 24.6],
        [0, 24.6, LENGTH],
      ]
    : [[0, 0, LENGTH]];
  const marks = [];
  for (const [side, from, to] of paths) {
    const pts = sample(p, side, from, to);
    ribbon(g, pts, 2.75, 0.028, mat('#8a8678'), owned);
    ribbon(g, pts, 2.46, 0.055, mat('#62635d'), owned);
    for (const offset of [-0.68, 0.68]) {
      ribbon(g, sample(p, side, from, to, offset), 0.13, 0.255, mat('#d2dcdb'), owned);
      ribbon(g, sample(p, side, from, to, offset), 0.19, 0.17, mat('#4e595a'), owned);
    }
    for (let j = from + 0.35; j < to; j += 0.72) {
      const x = p ? railX(j, side, p) : 0,
        dx = p ? (railX(j + 0.05, side, p) - railX(j - 0.05, side, p)) / 0.1 : 0;
      marks.push({ x, y: railY(j, side, p), z: -j, angle: -Math.atan(dx) });
    }
  }
  const sleepers = new THREE.InstancedMesh(shared.box, mat('#8c6846'), marks.length);
  const temp = new THREE.Object3D();
  marks.forEach((m, i) => {
    temp.position.set(m.x, 0.115 + m.y, m.z);
    temp.rotation.y = m.angle;
    temp.scale.set(1.92, 0.14, 0.23);
    temp.updateMatrix();
    sleepers.setMatrixAt(i, temp.matrix);
  });
  sleepers.receiveShadow = true;
  g.add(sleepers);
  const clips = new THREE.InstancedMesh(shared.box, mat('#535d59'), marks.length * 2);
  marks.forEach((m, i) => {
    for (const side of [-1, 1]) {
      temp.position.set(
        m.x + side * 0.68 * Math.cos(m.angle),
        m.y + 0.207,
        m.z - side * 0.68 * Math.sin(m.angle),
      );
      temp.rotation.y = m.angle;
      temp.scale.set(0.25, 0.063, 0.16);
      temp.updateMatrix();
      clips.setMatrixAt(i * 2 + (side === 1 ? 1 : 0), temp.matrix);
    }
  });
  clips.receiveShadow = true;
  g.add(clips);
  if (p?.high) {
    for (let d = p.fork + 1.4; d < 24; d += 1.45) {
      const y = railY(d, p.high, p),
        x = railX(d, p.high, p);
      if (y < 0.22) continue;
      const angle = -Math.atan2(railX(d + 0.1, p.high, p) - railX(d - 0.1, p.high, p), 0.2);
      box(g, '#777c76', x, y - 0.19, -d, 2.6, 0.35, 1.7, angle);
      if (y > 0.8) box(g, '#919d94', x, (y - 0.35) / 2, -d, 1.25, y - 0.35, 1.05, angle);
    }
  }
  const highlights = {};
  if (p) {
    for (const side of [-1, 1]) {
      let m = ribbon(
        g,
        sample(p, side, p.fork + 0.12, 24.3),
        0.49,
        0.286,
        mat('#ffe17a', true),
        owned,
      );
      m.visible = false;
      highlights[side] = m;
    }
  }
  return highlights;
}
function signal(g, status, x, z, y = 0) {
  const c = status === 'blocked' ? '#ff6654' : status === 'timed' ? '#ffcd64' : '#7cf2a0';
  const s = new THREE.Group();
  s.position.set(x, y, z);
  g.add(s);
  box(s, '#2e3e39', 0, 0.16, 0, 0.74, 0.32, 0.74);
  cyl(s, '#3e5050', 0, 1.05, 0, 0.105, 1.88);
  box(s, '#253637', 0, 2.04, 0, 0.78, 0.96, 0.48);
  const light = object(s, shared.sphere, mat(c, true), 0, 2.13, 0.25, 0.28, 0.28, 0.145);
  box(s, c, 0, 1.75, 0.25, 0.48, 0.1, 0.065, 0, true);
  // Both the light and the ground panel remain legible in the elevated camera.
  box(s, c, 0, 2.53, 0, 0.69, 0.09, 0.44, 0, true);
  return light;
}
function tunnelPortal(g, p) {
  if (!p.tunnel) return;
  // Short open-ended tunnel on the incoming branch; red signal remains outside.
  const d = p.merge + 0.2,
    x = railX(d, p.hazard, p),
    angle = -Math.atan2(railX(d + 0.1, p.hazard, p) - railX(d - 0.1, p.hazard, p), 0.2);
  const arch = new THREE.Group();
  arch.position.set(x, 0, -d);
  arch.rotation.y = angle;
  g.add(arch);
  for (const side of [-1, 1]) {
    box(arch, '#83908a', side * 1.48, 1.3, 0, 0.54, 2.6, 3.25);
    box(arch, '#aab1a2', side * 1.48, 1.4, 0.0, 0.72, 2.9, 0.25);
  }
  box(arch, '#6a786f', 0, 2.77, 0, 3.7, 0.56, 3.35);
  box(arch, '#aab1a2', 0, 2.79, 1.6, 3.85, 0.42, 0.28);
}
function makeIncoming(p) {
  const kind = TRAFFIC_MODELS[p.kind],
    g = new THREE.Group(),
    engine = createTrainModel(kind);
  g.add(engine);
  const parts = [engine];
  for (let i = 0; i < p.cars; i++) {
    const car = createTrainModel(kind, { car: true });
    g.add(car);
    parts.push(car);
  }
  return { group: g, parts };
}
function forecastIcon() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(2.65, 2.65, 1);
  sprite.renderOrder = 10;
  let last = -1;
  function update({ phase, blocked }) {
    const frame = Math.round(phase * 90) * 2 + Number(blocked);
    if (frame === last) return;
    last = frame;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = '#273a39';
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 12;
    for (const [start, end, closed] of CROSSING_ARCS) {
      ctx.strokeStyle = closed ? '#f77261' : '#8cf09c';
      ctx.beginPath();
      ctx.arc(64, 64, 45, start - Math.PI / 2, end - Math.PI / 2);
      ctx.stroke();
    }
    const a = phase * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = blocked ? '#ff7964' : '#c9ffd2';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(64, 64);
    ctx.lineTo(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34);
    ctx.stroke();
    ctx.fillStyle = '#ffd16a';
    ctx.font = 'bold 19px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('+4', 64, 90);
    texture.needsUpdate = true;
  }
  return {
    sprite,
    update,
    dispose() {
      material.dispose();
      texture.dispose();
    },
  };
}
function batchStatic(group) {
  const batches = new Map();
  for (const item of group.children) {
    if (!item.isMesh || item.isInstancedMesh || !Object.values(shared).includes(item.geometry))
      continue;
    const key = item.geometry.uuid + item.material.uuid;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(item);
  }
  for (const items of batches.values()) {
    if (items.length < 2) continue;
    const inst = new THREE.InstancedMesh(items[0].geometry, items[0].material, items.length);
    items.forEach((item, i) => {
      item.updateMatrix();
      inst.setMatrixAt(i, item.matrix);
      group.remove(item);
    });
    group.add(inst);
  }
}
function makeSection(index, seed, ghost = false, trialRoute = false) {
  const p = section(seed, index, trialRoute),
    group = new THREE.Group(),
    owned = [],
    extra = [];
  buildScenery(group, index, p, seed, ghost);
  const highlights = tracks(group, p, owned);
  const crossings = [];
  let cargo = null;
  if (p) {
    for (const s of [-1, 1]) {
      const d = p.fork + (p.check - p.fork) * 0.55,
        x = railX(d, s, p);
      signal(
        group,
        timedBranch(p, s) ? 'timed' : p.hazard === s ? 'blocked' : 'clear',
        x + s * 1.48,
        -d,
        railY(d, s, p),
      );
    }
    tunnelPortal(group, p);
    for (const side of [-1, 1]) {
      const gate = timedBranch(p, side);
      if (!gate) continue;
      const x = railX(gate.check, side, gate),
        z = -gate.check;
      for (const offset of [-0.65, 0.65])
        box(group, '#a3b4af', x, 0.22, z + offset, 8.8, 0.14, 0.13);
      for (let j = 0; j < 10; j++) box(group, '#866b4e', x - 4 + j * 0.89, 0.12, z, 0.2, 0.11, 1.9);
      const crossingTrain = createTrainModel('ember', { small: true });
      crossingTrain.rotation.y = Math.PI / 2;
      crossingTrain.position.set(x, 0, z);
      group.add(crossingTrain);
      const forecast = forecastIcon();
      forecast.sprite.position.set(x + side * 1.9, 3.7, z + 0.3);
      group.add(forecast.sprite);
      extra.push(forecast);
      crossings.push({ gate, crossingTrain, forecast });
    }
    if (p.cargo) {
      cargo = new THREE.Group();
      cargo.position.set(railX(p.check, p.cargo, p), 1.35 + railY(p.check, p.cargo, p), -p.check);
      group.add(cargo);
      const gem = object(cargo, shared.rock, mat('#f9d06f', true), 0, 0, 0, 0.6, 0.65, 0.6);
      gem.rotation.z = 0.5;
    }
  }
  batchStatic(group);
  return {
    group,
    p,
    highlights,
    crossings,
    cargo,
    dispose() {
      group.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
      });
      for (const geo of owned) geo.dispose();
      for (const item of extra) item.dispose();
    },
  };
}

export function createWorldRenderer(
  input,
  { cinematic = () => true, graphics = () => DEFAULT_GRAPHICS, onFallback } = {},
) {
  const canvas = document.createElement('canvas');
  canvas.className = 'world-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer,
    observer,
    effects,
    fleet,
    scene,
    sun,
    disposed = false,
    decorativeTime = 0;
  const resources = new Set();
  function forgetResource(event) {
    resources.delete(event.target);
    event.target.removeEventListener('dispose', forgetResource);
  }
  function trackResource(resource) {
    if (resource && !resources.has(resource)) {
      resources.add(resource);
      resource.addEventListener('dispose', forgetResource);
    }
  }
  function trackResources(group) {
    group.traverse((object) => {
      if (object.userData.importedAsset) return;
      if (object.isInstancedMesh) trackResource(object);
      trackResource(object.geometry);
      for (const material of [].concat(object.material || [])) {
        trackResource(material);
        if (material.map) trackResource(material.map);
      }
    });
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    observer?.disconnect();
    canvas.removeEventListener('webglcontextlost', lost);
    effects?.dispose();
    if (scene) trackResources(scene);
    for (const resource of resources) resource.dispose();
    fleet?.dispose();
    sun?.shadow.dispose();
    renderer?.dispose();
    canvas.remove();
  }
  const lost = (e) => {
    e.preventDefault();
    onFallback?.();
  };
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    input.before(canvas);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, 1, 0.2, 166);
    scene.background = color(PALETTES[0].sky);
    scene.fog = new THREE.Fog(PALETTES[0].fog, 40, 114);
    effects = createGraphicsEffects(renderer, scene, camera);
    fleet = createImportedFleet();
    const hemi = new THREE.HemisphereLight('#d0edff', '#78926a', 1.65);
    sun = new THREE.DirectionalLight('#ffe4b0', 2.35);
    sun.position.set(-23, 36, 12);
    sun.target.position.set(0, 0, -12);
    sun.castShadow = true;
    const shadowSize = window.innerWidth < 700 ? 512 : 1024;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    Object.assign(sun.shadow.camera, {
      left: -23,
      right: 23,
      top: 25,
      bottom: -25,
      near: 1,
      far: 90,
    });
    sun.shadow.normalBias = 0.038;
    sun.shadow.bias = -0.00035;
    scene.add(hemi, sun, sun.target);
    function castTrain(group) {
      group.traverse((o) => {
        if (o.isMesh && o.name !== 'smoke' && !o.material.transparent) {
          o.castShadow = !o.material.isMeshBasicMaterial;
          o.receiveShadow = true;
        }
      });
      return group;
    }

    function playerConsist(kind) {
      return CONSIST_OFFSETS.map((_, i) => castTrain(createTrainModel(kind, { car: i > 0 })));
    }
    let trainKind = 'golden',
      consist = playerConsist(trainKind);
    scene.add(...consist);
    const couplerMaterial = new THREE.MeshStandardMaterial({ color: '#394247', roughness: 0.72 });
    const couplers = CONSIST_OFFSETS.slice(1).map(() => {
      const coupler = new THREE.Mesh(shared.cylinder, couplerMaterial);
      scene.add(coupler);
      return coupler;
    });
    const couplingAxis = new THREE.Vector3(0, 1, 0);
    const couplingStart = new THREE.Vector3();
    const couplingEnd = new THREE.Vector3();
    const couplingDirection = new THREE.Vector3();
    function drawCouplers() {
      for (let i = 0; i < couplers.length; i++) {
        const front = consist[i];
        const rear = consist[i + 1];
        couplingStart.set(0, 0.39, 1.5).applyEuler(front.rotation).add(front.position);
        couplingEnd.set(0, 0.39, -1.5).applyEuler(rear.rotation).add(rear.position);
        const coupler = couplers[i];
        couplingDirection.subVectors(couplingEnd, couplingStart);
        coupler.position.copy(couplingStart).addScaledVector(couplingDirection, 0.5);
        coupler.scale.set(0.13, Math.max(0.025, couplingDirection.length()), 0.13);
        coupler.quaternion.setFromUnitVectors(couplingAxis, couplingDirection.normalize());
      }
    }
    const shadowMaterial = new THREE.MeshBasicMaterial({
      color: '#20352b',
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });
    const shadowGeo = new THREE.CircleGeometry(1, 24);
    const shadows = CONSIST_OFFSETS.map(() => new THREE.Mesh(shadowGeo, shadowMaterial));
    for (const s of shadows) {
      s.rotation.x = -Math.PI / 2;
      s.scale.set(1.25, 1.9, 1);
      scene.add(s);
    }
    const chunks = new Map(),
      incoming = new Map();
    let seed = null,
      ghostTheme = false,
      trialRoute = false,
      aspect = 1,
      first = true;
    const look = new THREE.Vector3(),
      targetColor = new THREE.Color(),
      camPos = new THREE.Vector3();
    let wasReady = null;
    const fx = new THREE.Group();
    scene.add(fx);
    const particles = [];
    const particleGeo = new THREE.BoxGeometry(0.15, 0.15, 0.15),
      particleMats = [
        new THREE.MeshBasicMaterial({ color: '#ffd66e' }),
        new THREE.MeshBasicMaterial({ color: '#f8f4c1' }),
        new THREE.MeshBasicMaterial({ color: '#ff7257' }),
      ];
    trackResource(particleGeo);
    for (const material of particleMats) trackResource(material);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Three reusable batches for hot sparks, scattered metal and expanding smoke.
    const crashGeos = [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.DodecahedronGeometry(1, 0),
      new THREE.IcosahedronGeometry(1, 1),
    ];
    const crashMats = [
      new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }),
      new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.48, metalness: 0.38 }),
      new THREE.MeshBasicMaterial({
        color: '#fff',
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    ];
    const crashMeshes = [32, 14, 10].map((n, i) => {
      const mesh = new THREE.InstancedMesh(crashGeos[i], crashMats[i], n);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.visible = false;
      const palette = [
        ['#ffb34d', '#fff2ad', '#ffdc78'],
        ['#626b68', '#a29d82', '#6a4939'],
        ['#96988b', '#6a7772', '#b1b3a1'],
      ][i];
      for (let j = 0; j < n; j++) mesh.setColorAt(j, new THREE.Color(palette[j % 3]));
      mesh.count = 0;
      fx.add(mesh);
      return mesh;
    });
    const crashTemp = new THREE.Object3D();
    let crashSpecs = null,
      crashKey = null;
    const recordMats = [
      new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }),
      new THREE.MeshBasicMaterial({
        color: '#fff8dd',
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      }),
    ];
    const recordColors = ['#ffd166', '#fff2ba', '#eeae42', '#83e0c2'].map(
      (c) => new THREE.Color(c),
    );
    const recordMeshes = [36, 12].map((n, i) => {
      const m = new THREE.InstancedMesh(crashGeos[i === 0 ? 0 : 2], recordMats[i], n);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      m.visible = false;
      fx.add(m);
      return m;
    });
    function drawRecord(run, age) {
      const totals = [0, 0],
        x = trainX(run),
        y = trainY(run);
      for (const p of recordParticles(run.seed + run.lastPass * 37, age, motionQuery.matches)) {
        const m = recordMeshes[p.kind],
          i = totals[p.kind]++;
        crashTemp.position.set(x + p.x, y + p.y, p.z);
        crashTemp.rotation.set(p.angle * 0.5, p.angle, p.angle * 0.8);
        crashTemp.scale.set(
          p.size,
          p.kind === 0 ? p.size * 0.48 : p.size,
          p.kind === 0 ? p.size * 1.9 : p.size,
        );
        crashTemp.updateMatrix();
        m.setMatrixAt(i, crashTemp.matrix);
        if (!p.kind) m.setColorAt(i, recordColors[p.color]);
      }
      recordMeshes.forEach((m, i) => {
        m.count = totals[i];
        m.visible = totals[i] > 0;
        if (totals[i]) {
          m.instanceMatrix.needsUpdate = true;
          if (m.instanceColor) m.instanceColor.needsUpdate = true;
        }
      });
    }

    function applyWreck(obj, pose, shadow = null) {
      obj.position.x += pose.x;
      obj.position.y += pose.y;
      obj.position.z += pose.z;
      obj.rotation.y += pose.yaw;
      obj.rotation.z += pose.roll;
      obj.rotation.x += pose.pitch;
      if (shadow) {
        shadow.position.x += pose.x;
        shadow.position.z += pose.z;
      }
    }
    function drawCrash(run, age) {
      for (const mesh of crashMeshes) {
        mesh.count = 0;
        mesh.visible = false;
      }
      const c = run.dead ? run.crash : run.ghostImpact;
      if (!c) return;
      const t = run.dead ? Math.min(age, CRASH_DURATION) : run.time - c.time;
      if (t > CRASH_DURATION) return;
      if (crashKey !== c) {
        crashKey = c;
        crashSpecs = crashParticles(run.seed + c.index * 71, motionQuery.matches);
      }
      const totals = [0, 0, 0];
      for (const p of crashSpecs) {
        const pose = particlePose(p, t);
        if (!pose) continue;
        const mesh = crashMeshes[p.kind],
          i = totals[p.kind]++;
        crashTemp.position.set(
          c.impactX + pose.x,
          c.impactY + 0.78 + pose.y,
          run.d - c.impactZ + pose.z,
        );
        crashTemp.rotation.set(
          p.kind === 0 ? 0.48 + pose.angle * 0.35 : pose.angle * 0.7,
          pose.angle,
          pose.angle * 0.4,
        );
        crashTemp.scale.set(
          pose.size,
          pose.size,
          p.kind === 0 ? pose.size * pose.stretch : pose.size,
        );
        crashTemp.updateMatrix();
        mesh.setMatrixAt(i, crashTemp.matrix);
      }
      crashMats[2].opacity = 0.34 * Math.max(0.12, 1 - t / 1.5);
      crashMeshes.forEach((mesh, i) => {
        mesh.count = totals[i];
        mesh.visible = totals[i] > 0;
        mesh.instanceMatrix.needsUpdate = true;
      });
    }
    function resize() {
      const w = input.clientWidth,
        h = input.clientHeight;
      if (w < 1 || h < 1) return;
      aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      effects.resize(w, h);
    }
    observer = new ResizeObserver(resize);
    observer.observe(input);
    resize();
    trackResources(scene);
    function clearChunks() {
      for (const c of chunks.values()) {
        scene.remove(c.group);
        c.dispose();
      }
      chunks.clear();
      for (const train of incoming.values()) scene.remove(train.group);
      incoming.clear();
    }
    function reset() {
      clearChunks();
      seed = null;
      first = true;
      wasReady = null;
      crashSpecs = null;
      crashKey = null;
      decorativeTime = 0;
      for (const mesh of [...crashMeshes, ...recordMeshes]) {
        mesh.count = 0;
        mesh.visible = false;
      }
      for (const p of particles) fx.remove(p.mesh);
      particles.length = 0;
    }
    function draw(run, mode, time, dt, crashAge = 0, recordAge = -1) {
      if (disposed) return;
      const settings = graphics();
      fleet.setClearcoat(settings.clearcoat);
      if (mode !== 'paused') decorativeTime += Math.max(0, dt);
      if ((run.trainModel ?? 'golden') !== trainKind) {
        scene.remove(...consist);
        trainKind = run.trainModel ?? 'golden';
        consist = playerConsist(trainKind);
        scene.add(...consist);
        for (const car of consist) trackResources(car);
      }
      if (seed !== run.seed || ghostTheme !== run.invincible || trialRoute !== run.trialRoute) {
        clearChunks();
        seed = run.seed;
        ghostTheme = run.invincible;
        trialRoute = run.trialRoute;
        first = true;
      }
      const base = Math.floor(run.d / LENGTH),
        wreck =
          run.dead && run.crash
            ? crashPose(
                crashAge,
                run.speed,
                run.crash.hitWagon,
                run.crash.direction,
                motionQuery.matches,
              )
            : null;
      for (let i = base - 1; i <= base + 4; i++) {
        if (!chunks.has(i)) {
          const c = makeSection(i, seed, ghostTheme, trialRoute);
          for (const crossing of c.crossings) castTrain(crossing.crossingTrain);
          chunks.set(i, c);
          scene.add(c.group);
          trackResources(c.group);
        }
      }
      for (const [i, c] of chunks) {
        if (i < base - 1 || i > base + 4) {
          scene.remove(c.group);
          c.dispose();
          chunks.delete(i);
          continue;
        }
        c.group.position.z = run.d - i * LENGTH;
        if (c.p) {
          const chosen = i === run.target ? run.selection : i === base ? run.locks[i] : 0;
          for (const s of [-1, 1]) c.highlights[s].visible = chosen === s;
          for (const { gate, crossingTrain, forecast } of c.crossings) {
            const ghost = run.ghostWrecks?.[i];
            const { position } = crossing(gate, ghost?.time ?? run.time);
            crossingTrain.position.x = railX(gate.check, gate.risk, gate) + position;
            fleet.apply(crossingTrain, -position);
            animateTrainModel(
              crossingTrain,
              -position,
              run.time,
              settings.particles && !motionQuery.matches && !run.dead,
            );
            if (
              wreck &&
              run.crash.reason === 'Crossing train' &&
              i === run.crash.index &&
              run.locks[i] === gate.risk
            ) {
              crossingTrain.position.y = 0;
              crossingTrain.position.z = -gate.check;
              crossingTrain.rotation.set(0, Math.PI / 2, 0);
              applyWreck(crossingTrain, wreck.opponent);
            } else {
              crossingTrain.position.y = 0;
              crossingTrain.position.z = -gate.check;
              crossingTrain.rotation.set(0, Math.PI / 2, 0);
            }
            if (ghost)
              applyWreck(
                crossingTrain,
                ghostWreckPose(run.time - ghost.time, ghost.direction, 0, motionQuery.matches),
              );
            forecast.update(crossingForecast(run, gate));
            forecast.sprite.visible =
              !run.dead && !ghost && (i === run.target || (i === base && run.lastPass < i));
          }
          if (c.cargo) {
            const t = motionQuery.matches ? 0 : decorativeTime;
            c.cargo.visible = run.lastPass < i;
            c.cargo.rotation.y = t * 1.5;
            c.cargo.position.y = 1.4 + railY(c.p.check, c.p.cargo, c.p) + Math.sin(t * 3) * 0.13;
          }
        }
      }
      // Build consists only within the distant scene, and remove them behind the camera.
      // Opponents follow the same globally connected route geometry as the player.
      const active = new Set();
      for (let i = Math.max(0, base - 2); i <= base + 5; i++) {
        const p = sectionForRun(run, i),
          t = opponent(run, p);
        if (!t) continue;
        const ghost = run.ghostWrecks?.[i];
        const trafficD = ghost?.trafficD ?? t.d;
        if (trafficD - run.d > 126 || trafficD + 3.2 * t.cars - run.d < -35) continue;
        active.add(i);
        if (!incoming.has(i)) {
          const model = makeIncoming(p);
          castTrain(model.group);
          incoming.set(i, model);
          scene.add(model.group);
          trackResources(model.group);
        }
        const model = incoming.get(i);
        model.parts.forEach((obj, j) => {
          const d = trafficD + 3.2 * j,
            here = incomingPose(run, p, d),
            before = incomingPose(run, p, d - 0.12),
            after = incomingPose(run, p, d + 0.12);
          obj.visible = chunks.has(Math.floor(d / LENGTH));
          const yaw = -Math.atan2(after.x - before.x, 0.24),
            pitch = Math.atan2(after.y - before.y, Math.hypot(0.24, after.x - before.x));
          obj.position.set(here.x, here.y + 0.22, run.d - d);
          obj.rotation.set(-pitch, Math.PI + yaw, 0, 'YXZ');
          fleet.apply(obj, -d);
          animateTrainModel(
            obj,
            -d,
            run.time,
            settings.particles && !motionQuery.matches && !run.dead && !ghost,
          );
          if (ghost)
            applyWreck(
              obj,
              ghostWreckPose(run.time - ghost.time, ghost.direction, j, motionQuery.matches),
            );
          if (
            wreck &&
            run.crash.reason === 'Oncoming train' &&
            i === run.crash.index &&
            j === run.crash.car
          )
            applyWreck(obj, wreck.opponent);
        });
      }
      for (const [id, model] of incoming) {
        if (!active.has(id)) {
          scene.remove(model.group);
          incoming.delete(id);
        }
      }
      function pose(obj, z, shadow) {
        const x = trainX(run, z),
          y = trainY(run, z),
          dx = trainX(run, z + 0.12) - trainX(run, z - 0.12),
          dy = trainY(run, z + 0.12) - trainY(run, z - 0.12),
          angle = Math.atan2(dx, 0.24),
          pitch = Math.atan2(dy, Math.hypot(dx, 0.24));
        obj.position.set(x, y + 0.22, run.d - z);
        obj.rotation.set(pitch, -angle, 0, 'YXZ');
        shadow.position.set(x, y + 0.08, run.d - z);
        shadow.rotation.z = angle;
      }
      let importedCount = 0;
      for (let i = 0; i < consist.length; i++) {
        const car = consist[i];
        const d = run.d - CONSIST_OFFSETS[i];
        pose(car, d, shadows[i]);
        if (fleet.apply(car, d)) importedCount++;
        animateTrainModel(
          car,
          d,
          mode === 'ready' ? time : run.time,
          i === 0 && settings.particles && !motionQuery.matches && !run.dead,
        );
        if (wreck) {
          const impact = i === 0 ? wreck.engine : wreck.wagon;
          const fade = i <= 1 ? 1 : 1 / i;
          applyWreck(
            car,
            Object.fromEntries(Object.entries(impact).map(([key, value]) => [key, value * fade])),
            shadows[i],
          );
        }
      }
      drawCouplers();
      canvas.dataset.rollingStock = importedCount === consist.length ? 'imported' : 'loading';
      canvas.dataset.consist = String(consist.length);
      if (settings.particles) {
        drawCrash(run, crashAge);
        drawRecord(run, recordAge);
      } else {
        for (const mesh of [...crashMeshes, ...recordMeshes]) mesh.visible = false;
        for (const p of particles) fx.remove(p.mesh);
        particles.length = 0;
      }
      const ready = mode === 'ready';
      // A showcase camera is used only on the menu. Starting or resuming gameplay
      // uses the exact pre-existing junction camera plan.
      if (wasReady !== ready) {
        first = true;
        wasReady = ready;
      }
      const t = motionQuery.matches ? 0 : Math.sin(time * 0.25),
        portrait = aspect < 0.85;
      let plan = ready
        ? portrait
          ? {
              x: 10 + t * 0.6,
              y: 9,
              z: 17.5,
              lookX: 0,
              lookY: 0.4,
              lookZ: 5.2,
              fov: 55,
              overview: false,
            }
          : {
              x: 14.5 + t * 1.1,
              y: 8.2,
              z: 19,
              lookX: -2,
              lookY: 0.7,
              lookZ: 5.2,
              fov: 51,
              overview: false,
            }
        : cameraPlan(
            run,
            aspect,
            motionQuery.matches && cinematic() !== 'overhead' ? 'steady' : cinematic(),
          );
      if (recordAge >= 0 && !wreck)
        plan = recordCamera(
          run,
          aspect,
          plan,
          recordAge,
          motionQuery.matches,
          cinematic() === 'steady',
        );
      if (wreck && wreck.cameraMix) {
        const c = run.crash,
          focusZ = run.d - c.impactZ,
          portrait = aspect < 0.85,
          m = wreck.cameraMix;
        const target = {
          x: c.impactX + c.direction * (portrait ? 6.4 : 8.1),
          y: c.impactY + (portrait ? 10.4 : 7.1),
          z: focusZ + (portrait ? 12.2 : 10.4),
          lookX: c.impactX,
          lookY: c.impactY + 0.7,
          lookZ: focusZ + 1.25,
          fov: portrait ? 56 : 49,
        };
        for (const k of ['x', 'y', 'z', 'lookX', 'lookY', 'lookZ', 'fov'])
          plan[k] = THREE.MathUtils.lerp(plan[k], target[k], m);
      }
      const alpha = first
        ? 1
        : 1 - Math.exp(-Math.max(0, dt) * (wreck || recordAge >= 0 ? 9 : plan.overview ? 8 : 4.5));
      camPos.set(plan.x, plan.y, plan.z);
      camera.position.lerp(camPos, alpha);
      camPos.set(plan.lookX, plan.lookY, plan.lookZ);
      look.lerp(camPos, alpha);
      camera.lookAt(look);
      camera.fov = first ? plan.fov : THREE.MathUtils.lerp(camera.fov, plan.fov, alpha);
      camera.updateProjectionMatrix();
      const pulse = motionQuery.matches ? 0 : (1 + Math.sin(decorativeTime * 0.4)) / 2,
        transition = districtTransition(run.d),
        pal = run.invincible
          ? { ...GHOST_DISTRICT, fill: 1.25 + pulse * 0.35 }
          : districtPalette(run.d),
        blend = first ? 1 : 1 - Math.exp(-Math.max(0, dt) * 1.5);
      scene.fog.color.lerp(targetColor.set(pal.fog), blend);
      hemi.color.lerp(targetColor.set(pal.ambient), blend);
      hemi.groundColor.lerp(targetColor.set(pal.ground), blend);
      sun.color.lerp(targetColor.set(pal.sun), blend);
      hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, pal.fill, blend);
      sun.intensity = THREE.MathUtils.lerp(sun.intensity, pal.key, blend);
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        pal.exposure,
        blend,
      );
      if (dt > 0) {
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.age += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy -= 6 * dt;
          p.z += p.vz * dt;
          p.mesh.position.set(p.x, p.y, run.d - p.z);
          p.mesh.rotation.x += dt * 4;
          p.mesh.scale.setScalar(Math.max(0.02, 1 - p.age / p.life));
          if (p.age >= p.life) {
            fx.remove(p.mesh);
            particles.splice(i, 1);
          }
        }
      }
      if (wreck) {
        camera.position.x += wreck.shakeX;
        camera.position.y += wreck.shakeY;
        camera.position.z += wreck.shakeZ;
        camera.lookAt(look);
      }
      first = false;
      effects.render(settings, {
        chunks,
        palette: pal,
        transition,
        ghost: run.invincible,
        speed: run.speed,
        moving: mode === 'running',
        reduced: motionQuery.matches,
        blend,
      });
      if (wreck) {
        camera.position.x -= wreck.shakeX;
        camera.position.y -= wreck.shakeY;
        camera.position.z -= wreck.shakeZ;
      }
    }
    function burst(x, z, count, type, time) {
      if (!graphics().particles) return;
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(particleGeo, particleMats[type === 'crash' ? 2 : i % 2]);
        fx.add(m);
        particles.push({
          mesh: m,
          x,
          z,
          y: 1.2,
          vx: (noise(i, time) - 0.5) * 6,
          vz: (noise(i, time, 7) - 0.5) * 5,
          vy: 2 + noise(i, time, 8) * 5,
          age: 0,
          life: 0.5 + noise(i, time, 3) * 0.6,
        });
      }
    }
    canvas.addEventListener('webglcontextlost', lost);
    return { draw, reset, burst, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
