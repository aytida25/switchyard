// Original miniature railway fleet. Geometry is generated once and reused by
// every consist. All bodies fit the original track gauge, spacing and tunnels.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 16);
const sphereGeo = new THREE.IcosahedronGeometry(1, 1);
const paint = new THREE.MeshPhysicalMaterial({
  vertexColors: true,
  roughness: 0.61,
  metalness: 0.12,
});
export function setTrainClearcoat(enabled) {
  const value = enabled ? 0.85 : 0;
  if (paint.clearcoat !== value) {
    paint.clearcoat = value;
    paint.clearcoatRoughness = 0.2;
    paint.needsUpdate = true;
  }
}
const light = new THREE.MeshBasicMaterial({ vertexColors: true });
const cache = new Map();
const smokeMaterials = [0.34, 0.25, 0.16].map(
  (opacity) =>
    new THREE.MeshStandardMaterial({
      color: '#c4c7bc',
      transparent: true,
      opacity,
      depthWrite: false,
      roughness: 1,
    }),
);
const pi = Math.PI;
const colors = {
  gold: '#efb83e',
  green: '#24483e',
  brass: '#cba167',
  dark: '#263336',
  steel: '#78858a',
  glass: '#326271',
  pale: '#9cd1d0',
  white: '#e6e8dc',
  red: '#8e363e',
  teal: '#277c80',
  copper: '#bb784c',
  coal: '#2e3538',
};

function builder() {
  const groups = [[], []];
  function part(geo, c, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, glow = false) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(sx, sy, sz),
    );
    g.applyMatrix4(m);
    g.deleteAttribute('uv');
    const color = new THREE.Color(c),
      data = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < data.length; i += 3) {
      data[i] = color.r;
      data[i + 1] = color.g;
      data[i + 2] = color.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(data, 3));
    groups[glow ? 1 : 0].push(g);
  }
  const box = (c, x, y, z, w, h, d, glow = false) =>
    part(boxGeo, c, x, y, z, w, h, d, 0, 0, 0, glow);
  const cyl = (c, x, y, z, r, h, axis = 'y', glow = false) =>
    part(
      cylGeo,
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      axis === 'z' ? pi / 2 : 0,
      0,
      axis === 'x' ? pi / 2 : 0,
      glow,
    );
  // Extruded polygon along the longitudinal axis: bevelled roofs and hoods.
  function profile(c, points, z, length) {
    const shape = new THREE.Shape();
    points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: length,
      bevelEnabled: false,
      curveSegments: 1,
    });
    part(geo, c, 0, 0, z - length / 2, 1, 1, 1);
    geo.dispose();
  }
  function shell(c, width, bottom, top, z, length, bevel = 0.12) {
    const w = width / 2;
    profile(
      c,
      [
        [-w, bottom],
        [-w, top - bevel],
        [-w + bevel, top],
        [w - bevel, top],
        [w, top - bevel],
        [w, bottom],
      ],
      z,
      length,
    );
  }
  function group() {
    const g = new THREE.Group();
    groups.forEach((parts, i) => {
      if (parts.length) {
        const geo = mergeGeometries(parts);
        parts.forEach((p) => p.dispose());
        g.add(new THREE.Mesh(geo, i ? light : paint));
      }
    });
    return g;
  }
  return { box, cyl, part, shell, group };
}
function chassis(b, { length = 2.85, body = colors.dark } = {}) {
  b.box(body, 0, 0.47, 0, 1.56, 0.24, length);
  b.box(colors.dark, 0, 0.29, 0, 1.04, 0.17, length - 0.43);
  for (const s of [-1, 1]) {
    b.box(colors.steel, s * 0.73, 0.41, 0, 0.11, 0.08, length - 0.19);
    for (const z of [-1.04, 1.04]) b.box(colors.dark, s * 0.56, 0.32, z, 0.49, 0.26, 0.42);
  }
  for (const s of [-1, 1]) {
    b.box(colors.dark, 0, 0.37, s * (length / 2 + 0.075), 0.22, 0.15, 0.22);
    b.box(colors.steel, 0, 0.37, s * (length / 2 + 0.18), 0.32, 0.12, 0.11);
  }
}
function lamps(b, z, main = '#fff2bf', y = 0.85) {
  for (const s of [-1, 1]) {
    b.box(colors.dark, s * 0.49, y, z, 0.24, 0.21, 0.1);
    b.box(main, s * 0.49, y, z - 0.055, 0.15, 0.13, 0.035, true);
    b.box('#d46247', s * 0.53, 0.77, 1.38, 0.13, 0.12, 0.04, true);
  }
}
function windows(b, { side = 0.73, y = 1.57, z = 0.58, front = 0.09, width = 0.51 } = {}) {
  b.box(colors.dark, 0, y, front, 1.29, 0.49, 0.045);
  for (const s of [-1, 1]) {
    b.box(colors.glass, s * 0.326, y, front - 0.028, 0.56, 0.38, 0.025);
    b.box(colors.pale, s * 0.326, y + 0.15, front - 0.044, 0.51, 0.045, 0.017);
    b.box(colors.dark, s * side, y, z, 0.055, 0.49, width + 0.09);
    b.box(colors.glass, s * (side + 0.027), y, z, 0.026, 0.38, width);
    b.box(colors.pale, s * (side + 0.045), y + 0.153, z, 0.018, 0.039, width - 0.08);
  }
}
function golden(b) {
  chassis(b, { body: colors.green });
  b.shell(colors.gold, 1.35, 0.57, 1.33, -0.42, 1.72, 0.11);
  b.shell(colors.gold, 1.48, 0.6, 1.85, 0.73, 1.03, 0.09);
  b.shell(colors.green, 1.65, 1.82, 2.05, 0.73, 1.16, 0.12);
  windows(b, { side: 0.741, y: 1.57, z: 0.75, front: 0.208, width: 0.57 });
  b.box(colors.dark, 0, 1.56, 1.26, 1.25, 0.47, 0.05);
  b.box(colors.glass, 0, 1.56, 1.295, 1.05, 0.35, 0.024);
  for (const s of [-1, 1]) {
    b.box(colors.green, s * 0.69, 0.85, -0.46, 0.045, 0.12, 1.62);
    b.box(colors.brass, s * 0.757, 1.02, 0.77, 0.04, 0.13, 0.36);
    b.box(colors.dark, s * 0.68, 1.15, -0.72, 0.045, 0.24, 0.48);
    for (let i = 0; i < 5; i++)
      b.box(colors.steel, s * 0.711, 1.15, -0.91 + i * 0.095, 0.02, 0.19, 0.024);
    b.box(colors.brass, s * 0.79, 0.76, 0.34, 0.055, 0.39, 0.055);
    b.box(colors.dark, s * 0.79, 0.57, 0.34, 0.16, 0.08, 0.33);
  }
  b.box(colors.green, 0, 0.99, -1.3, 1.07, 0.47, 0.07);
  for (let j = 0; j < 5; j++) b.box(colors.steel, 0, 0.83 + j * 0.075, -1.35, 0.91, 0.025, 0.035);
  b.box('#99512c', 0, 0.52, -1.39, 1.65, 0.28, 0.15);
  for (const s of [-1, 1])
    for (let j = 0; j < 2; j++)
      b.box('#f8d47d', s * (0.35 + j * 0.29), 0.52, -1.48, 0.17, 0.11, 0.03);
  b.cyl(colors.dark, 0, 1.46, -0.86, 0.145, 0.31);
  b.cyl(colors.steel, 0, 1.62, -0.86, 0.19, 0.07);
  b.box(colors.green, 0, 1.38, -0.21, 0.51, 0.12, 0.39);
  lamps(b, -1.36);
}
function ironhaul(b) {
  chassis(b);
  b.shell(colors.red, 1.48, 0.6, 1.68, -0.32, 1.88, 0.16);
  b.shell(colors.red, 1.48, 0.6, 1.9, 0.78, 1.01, 0.13);
  b.shell('#403943', 1.62, 1.83, 2.06, 0.78, 1.1, 0.14);
  windows(b, { y: 1.62, z: 0.78, front: 0.272, width: 0.57 });
  b.box(colors.dark, 0, 1.24, -1.28, 1.1, 0.62, 0.09);
  for (let i = 0; i < 7; i++) b.box(colors.steel, 0, 0.98 + i * 0.075, -1.34, 0.93, 0.028, 0.035);
  for (const s of [-1, 1]) {
    b.box('#e1b57c', s * 0.752, 0.83, 0, 0.045, 0.11, 2.54);
    b.box(colors.dark, s * 0.752, 1.32, -0.48, 0.045, 0.39, 1.04);
    for (let i = 0; i < 9; i++)
      b.box('#716b69', s * 0.782, 1.32, -0.9 + i * 0.105, 0.04, 0.3, 0.04);
    b.box(colors.dark, s * 0.79, 0.66, 0.31, 0.13, 0.12, 0.44);
    b.box(colors.brass, s * 0.79, 1.08, 0.31, 0.045, 0.53, 0.045);
  }
  b.box(colors.dark, 0, 1.73, -0.57, 0.66, 0.15, 0.73);
  b.cyl(colors.steel, -0.22, 1.84, -0.65, 0.115, 0.17);
  b.cyl(colors.steel, 0.22, 1.84, -0.65, 0.115, 0.17);
  b.box(colors.dark, 0, 0.53, -1.37, 1.61, 0.25, 0.21);
  lamps(b, -1.34, '#fff0bc');
}
function silverline(b, express) {
  chassis(b, { body: '#40505b', length: 2.77 });
  const accent = express ? '#237e9c' : colors.teal;
  b.shell(colors.white, 1.49, 0.53, 1.82, 0.24, 2.12, 0.22);
  // Rounded, tapered nose using polygon cross sections and sloping upper hood.
  b.shell(colors.white, 1.37, 0.53, 1.46, -0.99, 0.58, 0.24);
  b.shell(colors.white, 1.05, 0.53, 1.04, -1.36, 0.19, 0.16);
  b.part(boxGeo, colors.white, 0, 1.47, -0.92, 1.19, 0.25, 0.69, -0.5);
  b.part(boxGeo, colors.dark, 0, 1.62, -0.9, 1.12, 0.34, 0.055, -0.5);
  b.part(boxGeo, colors.glass, 0, 1.63, -0.94, 0.97, 0.24, 0.029, -0.5);
  b.part(boxGeo, colors.pale, 0, 1.71, -0.974, 0.84, 0.055, 0.017, -0.5);
  for (const s of [-1, 1]) {
    b.box(accent, s * 0.752, 0.87, 0.29, 0.035, 0.22, 2.02);
    b.box(accent, s * 0.69, 0.87, -0.99, 0.035, 0.22, 0.55);
    b.box(colors.glass, s * 0.756, 1.45, 0.38, 0.04, 0.41, 1.63);
    for (let i = 0; i < 4; i++)
      b.box(colors.white, s * 0.781, 1.45, -0.28 + i * 0.43, 0.025, 0.44, 0.08);
    b.box(colors.pale, s * 0.781, 1.59, 0.37, 0.016, 0.06, 1.53);
  }
  b.shell('#849b9e', 1.25, 1.79, 1.94, 0.3, 1.86, 0.13);
  b.box(accent, 0, 0.88, -1.465, 0.94, 0.18, 0.04);
  for (const s of [-1, 1]) b.box('#e6fcff', s * 0.35, 0.99, -1.47, 0.23, 0.11, 0.035, true);
}
function ember(b) {
  chassis(b, { body: '#413c36' });
  b.cyl(colors.coal, 0, 1.13, -0.36, 0.57, 1.91, 'z');
  for (const z of [-1.1, -0.63, -0.12, 0.39]) b.cyl(colors.copper, 0, 1.13, z, 0.586, 0.07, 'z');
  b.cyl('#1b262b', 0, 1.13, -1.34, 0.5, 0.1, 'z');
  b.cyl(colors.brass, 0, 1.13, -1.408, 0.15, 0.09, 'z');
  b.cyl('#fff0b4', 0, 1.13, -1.47, 0.105, 0.035, 'z', true);
  b.shell('#354442', 1.47, 0.63, 1.89, 0.8, 1.0, 0.14);
  b.shell('#1b292a', 1.65, 1.85, 2.09, 0.8, 1.11, 0.14);
  windows(b, { side: 0.739, y: 1.57, z: 0.76, front: 0.29, width: 0.55 });
  b.cyl(colors.coal, 0, 1.83, -0.99, 0.19, 0.37);
  b.cyl(colors.copper, 0, 2.04, -0.99, 0.25, 0.13);
  b.cyl(colors.brass, 0, 1.75, -0.34, 0.23, 0.23);
  b.cyl(colors.copper, 0, 1.72, 0.09, 0.13, 0.22);
  for (const s of [-1, 1]) {
    b.box(colors.copper, s * 0.62, 0.8, -0.28, 0.06, 0.07, 1.91);
    b.box(colors.dark, s * 0.67, 0.66, -0.64, 0.31, 0.27, 0.48);
    b.box(colors.brass, s * 0.75, 1.08, 0.78, 0.035, 0.16, 0.39);
  }
  b.box(colors.copper, 0, 0.54, -1.39, 1.62, 0.21, 0.2);
  for (let i = 0; i < 7; i++) b.box(colors.dark, -0.63 + i * 0.21, 0.44, -1.49, 0.055, 0.16, 0.055);
}

// Bramble: an original compact teal-and-cream tank engine with a brass bell,
// rounded boiler and oversized driving wheels. No character likeness or marks.
function bramble(b) {
  const teal = '#2ab1a0',
    cream = '#fff0cc',
    navy = '#173946',
    brass = '#dfb36b';
  chassis(b, { body: navy });
  b.cyl(teal, 0, 1.18, -0.36, 0.56, 1.84, 'z');
  for (const z of [-1.03, -0.41, 0.21]) b.cyl(brass, 0, 1.18, z, 0.575, 0.065, 'z');
  b.cyl(navy, 0, 1.18, -1.32, 0.5, 0.18, 'z');
  b.cyl(brass, 0, 1.18, -1.43, 0.19, 0.07, 'z');
  b.cyl('#fff6ce', 0, 1.18, -1.48, 0.14, 0.035, 'z', true);
  b.shell(teal, 1.48, 0.64, 1.87, 0.8, 1.02, 0.12);
  b.shell(cream, 1.65, 1.83, 2.06, 0.8, 1.13, 0.18);
  windows(b, { side: 0.74, y: 1.56, z: 0.82, front: 0.28, width: 0.54 });
  b.cyl(navy, 0, 1.84, -0.94, 0.16, 0.42);
  b.cyl(brass, 0, 2.05, -0.94, 0.25, 0.1);
  b.cyl(brass, 0, 1.78, -0.15, 0.16, 0.26);
  for (const side of [-1, 1]) {
    b.box(teal, side * 0.55, 0.99, -0.28, 0.37, 0.59, 1.54);
    b.box(cream, side * 0.743, 0.96, -0.28, 0.035, 0.12, 1.44);
    b.box(brass, side * 0.765, 0.68, -0.29, 0.06, 0.09, 1.51);
    b.box(cream, side * 0.75, 1.13, 0.8, 0.035, 0.22, 0.35);
  }
  b.box(navy, 0, 0.53, -1.43, 1.63, 0.26, 0.18);
  b.box(brass, 0, 0.47, -1.53, 1.36, 0.09, 0.06);
}
function wagon(b, type) {
  chassis(b, { length: 2.6, body: type === 'golden' ? colors.green : colors.dark });
  if (type === 'silverline') {
    b.shell(colors.white, 1.46, 0.56, 1.82, 0, 2.57, 0.19);
    b.shell('#839a9d', 1.24, 1.79, 1.92, 0, 2.49, 0.13);
    for (const s of [-1, 1]) {
      b.box(colors.teal, s * 0.742, 0.86, 0, 0.035, 0.2, 2.55);
      b.box(colors.glass, s * 0.743, 1.43, 0, 0.03, 0.43, 2.34);
      for (let j = 0; j < 6; j++)
        b.box(colors.white, s * 0.766, 1.43, -1.1 + j * 0.44, 0.04, 0.48, 0.09);
      b.box(colors.pale, s * 0.765, 1.58, 0, 0.02, 0.047, 2.29);
    }
  } else {
    const wood = type === 'golden',
      c = wood ? '#b58750' : type === 'ember' ? '#424947' : '#77524c';
    b.box(c, 0, 0.65, 0, 1.46, 0.23, 2.52);
    for (const s of [-1, 1]) {
      b.box(c, s * 0.67, 1.03, 0, 0.13, 0.66, 2.48);
      b.box(wood ? '#dbb47b' : colors.steel, s * 0.67, 1.38, 0, 0.17, 0.1, 2.52);
      b.box(c, 0, 1.03, s * 1.18, 1.35, 0.66, 0.13);
      for (let j = 0; j < 5; j++)
        b.box(wood ? '#6b5237' : '#433b3c', s * 0.75, 1.025, -1.0 + j * 0.5, 0.06, 0.64, 0.076);
      if (wood)
        for (let j = 0; j < 2; j++)
          b.box('#8e663e', s * 0.75, 0.86 + j * 0.23, 0, 0.035, 0.036, 2.5);
    }
    if (wood) {
      // Stacked timber crates, not a solid cube occupying the whole wagon.
      for (let j = 0; j < 3; j++) {
        const z = -0.77 + j * 0.79;
        b.box('#ce9e59', 0, 1.05, z, 1.02, 0.66, 0.69);
        for (const s of [-1, 1]) {
          b.box('#896039', s * 0.51, 1.06, z, 0.04, 0.62, 0.08);
          b.box('#e3bc78', 0, 1.395, z + s * 0.22, 1.05, 0.035, 0.08);
        }
      }
    } else {
      for (let i = 0; i < 12; i++)
        b.part(
          sphereGeo,
          i % 3 === 0 ? '#485154' : '#303739',
          ((i % 3) - 1) * 0.34,
          1.33 + (i % 2) * 0.1,
          -0.91 + Math.floor(i / 3) * 0.58,
          0.3,
          0.22,
          0.38,
          0,
          i * 0.7,
        );
    }
  }
}
function wheelset(radius, steam) {
  const b = builder();
  b.cyl(colors.dark, 0, 0, 0, 0.075, 1.39, 'x');
  for (const s of [-1, 1]) {
    b.cyl(colors.dark, s * 0.66, 0, 0, radius, 0.19, 'x');
    b.cyl(colors.steel, s * 0.764, 0, 0, radius * 0.9, 0.039, 'x');
    b.cyl(steam ? colors.copper : '#3e4e50', s * 0.792, 0, 0, radius * 0.66, 0.023, 'x');
    b.cyl(colors.brass, s * 0.812, 0, 0, radius * 0.24, 0.042, 'x');
    for (let i = 0; i < (steam ? 6 : 3); i++)
      b.part(
        boxGeo,
        steam ? '#b46c4a' : colors.steel,
        s * 0.81,
        0,
        0,
        0.025,
        radius * 1.15,
        0.045,
        (i * pi) / (steam ? 6 : 3),
      );
  }
  return b.group();
}
const builds = {
  golden,
  ironhaul,
  silverline,
  express: (b) => silverline(b, true),
  ember,
  bramble,
};
function template(kind, car) {
  const key = kind + ':' + car;
  if (cache.has(key)) return cache.get(key);
  const b = builder(),
    steam = (kind === 'ember' || kind === 'bramble') && !car;
  if (car) wagon(b, kind === 'express' ? 'silverline' : kind);
  else builds[kind](b);
  const root = b.group(),
    radius = steam ? 0.35 : car ? 0.275 : 0.31;
  const axles = steam ? [-0.92, -0.19, 0.57] : [-0.94, 0.94],
    w = wheelset(radius, steam);
  for (const z of axles) {
    const wheel = w.clone();
    wheel.position.set(0, radius + 0.035, z);
    wheel.name = 'axle';
    root.add(wheel);
  }
  if (!car && (kind === 'golden' || steam)) {
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(sphereGeo, smokeMaterials[i]);
      puff.name = 'smoke';
      puff.userData.index = i;
      puff.visible = false;
      root.add(puff);
    }
  }
  root.userData = { kind, car, radius };
  cache.set(key, root);
  return root;
}
export function createTrainModel(kind = 'golden', { car = false, small = false } = {}) {
  if (!builds[kind]) kind = 'golden';
  const model = template(kind, car).clone(true);
  if (small) model.scale.setScalar(0.88);
  return model;
}
export function animateTrainModel(model, distance, time = 0, smoke = true) {
  const angle = -distance / (model.userData.radius * model.scale.x);
  for (const part of model.children) {
    if (part.name === 'axle') part.rotation.x = angle;
    if (part.name === 'smoke') {
      const age = (((time * 1.45 + part.userData.index / 3) % 1) + 1) % 1,
        steam = ['ember', 'bramble'].includes(model.userData.kind);
      part.visible = smoke;
      part.position.set(
        Math.sin(age * 4) * 0.09,
        (steam ? 2.13 : 1.67) + 0.62 * age,
        -0.9 + age * 1.12,
      );
      part.scale.setScalar((steam ? 0.11 : 0.075) + age * (steam ? 0.16 : 0.1));
    }
  }
}
export const TRAFFIC_MODELS = {
  passenger: 'silverline',
  freight: 'ironhaul',
  express: 'express',
  maintenance: 'ember',
};
