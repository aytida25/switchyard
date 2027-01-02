// Optional render-only effects. No simulation, replay or leaderboard state is changed.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { LENGTH } from './simulation.mjs';
import { districtPalette, DISTRICTS, GHOST_DISTRICT } from './scenery.mjs';
import { setTrainClearcoat } from './trainModels.mjs';

function surfaceMap(roughness) {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const grain =
        0.5 +
        0.23 * Math.sin(3 * u + 2 * v) +
        0.16 * Math.cos(5 * u - 3 * v) +
        0.08 * Math.sin(13 * u + 11 * v);
      const val = Math.round(255 * (roughness ? 0.28 + grain * 0.62 : grain));
      const offset = (y * size + x) * 4;
      data.set([val, val, val, 255], offset);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// A generated linear HDR equirectangular sky (sun radiance exceeds 1.0).
function hdrSky(palette) {
  const width = 256;
  const height = 128;
  const data = new Uint16Array(width * height * 4);
  const horizon = new THREE.Color(palette.fog);
  const zenith = new THREE.Color(palette.sky).multiplyScalar(0.75);
  const ground = new THREE.Color(palette.earth).multiplyScalar(0.28);
  const sunlight = new THREE.Color(palette.sun);
  const sun = new THREE.Vector3(-23, 36, 24).normalize();
  const c = new THREE.Color();
  const dir = new THREE.Vector3();
  for (let y = 0; y < height; y++) {
    const latitude = Math.PI * ((y + 0.5) / height - 0.5);
    const up = Math.sin(latitude);
    for (let x = 0; x < width; x++) {
      const longitude = Math.PI * 2 * ((x + 0.5) / width - 0.5);
      dir.set(
        Math.cos(latitude) * Math.cos(longitude),
        up,
        Math.cos(latitude) * Math.sin(longitude),
      );
      c.copy(horizon).lerp(up > 0 ? zenith : ground, Math.sqrt(Math.abs(up)));
      if (up > 0) {
        const dot = Math.max(0, dir.dot(sun));
        const glow = Math.pow(dot, 90) * 0.65 + Math.pow(dot, 1400) * 20;
        c.r += sunlight.r * glow;
        c.g += sunlight.g * glow;
        c.b += sunlight.b * glow;
      }
      const i = (y * width + x) * 4;
      data[i] = THREE.DataUtils.toHalfFloat(c.r);
      data[i + 1] = THREE.DataUtils.toHalfFloat(c.g);
      data[i + 2] = THREE.DataUtils.toHalfFloat(c.b);
      data[i + 3] = THREE.DataUtils.toHalfFloat(1);
    }
  }
  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const cinematicShader = {
  uniforms: { tDiffuse: { value: null }, blur: { value: 0 }, grade: { value: 0 } },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float blur;
    uniform float grade;
    varying vec2 vUv;
    void main() {
      vec2 delta = vUv - vec2(0.5, 0.57);
      // Keep the centre and junction signals readable.
      vec2 stepUv = delta * blur * smoothstep(0.26, 0.72, length(delta));
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (blur > 0.0) {
        c = c * 0.5 +
          texture2D(tDiffuse, clamp(vUv - stepUv, 0.0, 1.0)).rgb * 0.25 +
          texture2D(tDiffuse, clamp(vUv + stepUv, 0.0, 1.0)).rgb * 0.25;
      }
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 graded = mix(vec3(luma), c, 1.08);
      graded = max(vec3(0.0), graded * vec3(1.04, 1.0, 0.96) + vec3(0.004, 0.008, 0.016));
      gl_FragColor = vec4(mix(c, graded, grade), 1.0);
    }
  `,
};

function fogVolume() {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      tint: { value: new THREE.Color() },
    },
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 worldPos;
      varying vec3 centre;
      void main() {
        worldPos = (modelMatrix * vec4(position, 1.0)).xyz;
        centre = modelMatrix[3].xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 tint;
      varying vec3 worldPos;
      varying vec3 centre;
      void main() {
        vec3 ray = normalize(worldPos - cameraPosition);
        vec3 halfSize = vec3(6.0, 4.0, 46.0);
        vec3 inv = 1.0 / (ray + vec3(0.00001));
        vec3 a = (centre - halfSize - cameraPosition) * inv;
        vec3 b = (centre + halfSize - cameraPosition) * inv;
        vec3 mn = min(a, b), mx = max(a, b);
        float start = max(0.0, max(mn.x, max(mn.y, mn.z)));
        float end = min(mx.x, min(mx.y, mx.z));
        float stepSize = max(0.0, end - start) / 12.0;
        float opticalDepth = 0.0;
        for (int i = 0; i < 12; i++) {
          vec3 p = cameraPosition + ray * (start + (float(i) + 0.5) * stepSize) - centre;
          vec3 edge = 1.0 - smoothstep(vec3(0.65), vec3(1.0), abs(p) / halfSize);
          float noise = 0.62 + 0.22 * sin(p.x * 0.8 + p.z * 0.17) * cos(p.z * 0.24 - p.y);
          opticalDepth += edge.x * edge.y * edge.z * noise * stepSize * 0.065;
        }
        gl_FragColor = vec4(tint, min(0.32, 1.0 - exp(-opticalDepth)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const group = new THREE.Group();
  for (const side of [-1, 1]) {
    const volume = new THREE.Mesh(geometry, material);
    volume.position.set(side * 22, 2, -43);
    volume.scale.set(12, 8, 92);
    volume.frustumCulled = false;
    group.add(volume);
  }
  return { group, geometry, material };
}

const isBridge = (index, p) =>
  p?.stage.theme === 2 || ((p?.stage.theme ?? 0) === 0 && index >= 4 && index % 5 === 4);

export function createGraphicsEffects(renderer, scene, camera) {
  let composer, regularPass, aoPass, lookPass, outputPass;
  let postKey = '',
    width = 1,
    height = 1;
  const skies = new Map();
  let skyDome;
  const background = new THREE.Color();
  const skyColor = new THREE.Color();
  let heightMap, roughMap, terrainGeometry, reflector, fog;
  const terrain = new Map();
  const terrainMaterials = new Map();
  let last = {};

  function resize(w, h) {
    width = w;
    height = h;
    composer?.setSize(w, h);
  }

  function clearPost() {
    regularPass?.dispose();
    aoPass?.dispose();
    lookPass?.dispose();
    outputPass?.dispose();
    composer?.dispose();
    regularPass = aoPass = lookPass = outputPass = composer = null;
    postKey = '';
  }

  function setupPost(settings) {
    const key = [settings.ao, settings.blur, settings.grading].join(':');
    if (key === postKey) return;
    clearPost();
    postKey = key;
    if (!settings.ao && !settings.blur && !settings.grading) return;
    composer = new EffectComposer(renderer);
    // Expensive screen passes are capped at one render pixel per CSS pixel.
    composer.setPixelRatio(Math.min(1, renderer.getPixelRatio()));
    if (settings.ao) {
      aoPass = new SSAOPass(scene, camera, width, height, 16);
      aoPass.kernelRadius = 5;
      aoPass.minDistance = 0.001;
      aoPass.maxDistance = 0.065;
      composer.addPass(aoPass);
    } else {
      regularPass = new RenderPass(scene, camera);
      composer.addPass(regularPass);
    }
    if (settings.blur || settings.grading) {
      lookPass = new ShaderPass(cinematicShader);
      composer.addPass(lookPass);
    }
    outputPass = new OutputPass();
    composer.addPass(outputPass);
    composer.setSize(width, height);
  }

  function clearSky() {
    scene.background = background;
    scene.environment = null;
    if (skyDome) {
      scene.remove(skyDome);
      skyDome.geometry.dispose();
      skyDome.material.dispose();
      skyDome = null;
    }
    for (const { texture, target } of skies.values()) {
      texture.dispose();
      target.dispose();
    }
    skies.clear();
  }

  function getSky(palette) {
    if (skies.has(palette.sky)) return skies.get(palette.sky);
    const texture = hdrSky(palette);
    const pmrem = new THREE.PMREMGenerator(renderer);
    let target;
    try {
      target = pmrem.fromEquirectangular(texture);
    } finally {
      pmrem.dispose();
    }
    const sky = { texture, target };
    skies.set(palette.sky, sky);
    return sky;
  }

  function updateSky(settings, transition, ghost) {
    scene.background = background;
    if (!settings.hdri) {
      if (skies.size) clearSky();
      return;
    }
    const from = getSky(ghost ? GHOST_DISTRICT : DISTRICTS[transition.from]);
    const to = getSky(ghost ? GHOST_DISTRICT : DISTRICTS[transition.to]);
    const mix = ghost ? 0 : transition.mix;
    if (!skyDome) {
      // Blend the actual HDR textures continuously on a camera-centred sky
      // sphere. The reflection environment fades through the midpoint rather
      // than swapping at full intensity. PMREMs are cached per district.
      const material = new THREE.ShaderMaterial({
        uniforms: { skyA: { value: null }, skyB: { value: null }, skyMix: { value: 0 } },
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: false,
        vertexShader: `
          varying vec3 vDirection;
          void main() {
            vDirection = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D skyA;
          uniform sampler2D skyB;
          uniform float skyMix;
          varying vec3 vDirection;
          void main() {
            vec3 d = normalize(vDirection);
            vec2 uv = vec2(atan(d.z, d.x) / 6.28318530718 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265359 + 0.5);
            gl_FragColor = vec4(mix(texture2D(skyA, uv).rgb, texture2D(skyB, uv).rgb, skyMix), 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      });
      skyDome = new THREE.Mesh(new THREE.SphereGeometry(145, 24, 16), material);
      skyDome.frustumCulled = false;
      skyDome.renderOrder = -1000;
      scene.add(skyDome);
    }
    skyDome.position.copy(camera.position);
    skyDome.material.uniforms.skyA.value = from.texture;
    skyDome.material.uniforms.skyB.value = to.texture;
    skyDome.material.uniforms.skyMix.value = mix;
    scene.environment = (mix < 0.5 ? from : to).target.texture;
    scene.environmentIntensity =
      from === to ? 0.55 : 0.55 * Math.min(1, Math.abs(mix - 0.5) * 5);
  }

  function dropTerrain(group) {
    const detail = terrain.get(group);
    if (detail) group.remove(detail);
    terrain.delete(group);
  }

  function clearTerrain() {
    for (const group of terrain.keys()) dropTerrain(group);
    for (const material of terrainMaterials.values()) material.dispose();
    terrainMaterials.clear();
    terrainGeometry?.dispose();
    heightMap?.dispose();
    roughMap?.dispose();
    terrainGeometry = heightMap = roughMap = null;
  }

  function updateTerrain(settings, chunks, ghost) {
    if (!settings.displacement && !settings.roughness) {
      if (terrainGeometry) clearTerrain();
      return;
    }
    if (!terrainGeometry) {
      terrainGeometry = new THREE.PlaneGeometry(26, LENGTH, 36, 36);
      heightMap = surfaceMap(false);
      roughMap = surfaceMap(true);
      const uv = terrainGeometry.attributes.uv;
      const colors = [];
      for (let i = 0; i < uv.count; i++) {
        const shade = 0.9 + 0.1 * Math.sin(uv.getX(i) * 24) * Math.cos(uv.getY(i) * 18);
        colors.push(shade, shade, shade);
      }
      terrainGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    }
    const active = new Set();
    for (const [index, chunk] of chunks) {
      const palette = districtPalette((index + 0.5) * LENGTH, ghost);
      const bridge = isBridge(index, chunk.p);
      active.add(chunk.group);
      if (terrain.has(chunk.group)) continue;
      let material = terrainMaterials.get(palette.earth);
      if (!material) {
        material = new THREE.MeshStandardMaterial({
          color: palette.earth,
          roughness: 0.94,
          vertexColors: true,
        });
        terrainMaterials.set(palette.earth, material);
      }
      const group = new THREE.Group();
      for (const side of [-1, 1]) {
        const mesh = new THREE.Mesh(terrainGeometry, material);
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(side * 25, bridge ? 0.018 : 0.012, -LENGTH / 2);
        mesh.scale.x = bridge ? 20 / 26 : 1;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      chunk.group.add(group);
      terrain.set(chunk.group, group);
    }
    for (const group of terrain.keys()) if (!active.has(group)) dropTerrain(group);
    for (const material of terrainMaterials.values()) {
      const displacement = settings.displacement ? heightMap : null;
      const rough = settings.roughness ? roughMap : null;
      if (material.displacementMap !== displacement || material.roughnessMap !== rough) {
        material.displacementMap = displacement;
        material.displacementScale = settings.displacement ? 0.18 : 0;
        material.roughnessMap = rough;
        material.needsUpdate = true;
      }
    }
  }

  function updateReflection(settings, chunks) {
    if (!settings.reflection) {
      if (reflector) {
        scene.remove(reflector);
        reflector.geometry.dispose();
        reflector.dispose();
        reflector = null;
      }
      return;
    }
    if (!reflector) {
      reflector = new Reflector(new THREE.PlaneGeometry(78, LENGTH), {
        color: 0x6795a5,
        textureWidth: 512,
        textureHeight: 256,
        clipBias: 0.003,
        multisample: 0,
      });
      reflector.rotation.x = -Math.PI / 2;
      const reflect = reflector.onBeforeRender;
      reflector.onBeforeRender = function (r, s, ...args) {
        // Do not render a mirror while SSAO is drawing its override normal material.
        if (!s.overrideMaterial) reflect.call(this, r, s, ...args);
      };
      scene.add(reflector);
    }
    const candidates = [...chunks.entries()]
      .filter(([i, chunk]) => isBridge(i, chunk.p))
      .sort(
        (a, b) =>
          Math.abs(a[1].group.position.z - LENGTH / 2) -
          Math.abs(b[1].group.position.z - LENGTH / 2),
      );
    reflector.visible = candidates.length > 0;
    if (reflector.visible) {
      reflector.position.set(0, -4.67, candidates[0][1].group.position.z - LENGTH / 2);
    }
  }

  function updateFog(settings, palette) {
    if (!settings.fog) {
      if (fog) {
        scene.remove(fog.group);
        fog.geometry.dispose();
        fog.material.dispose();
        fog = null;
      }
      return;
    }
    if (!fog) {
      fog = fogVolume();
      scene.add(fog.group);
    }
    fog.material.uniforms.tint.value.set(palette.fog);
  }

  function render(settings, { chunks, palette, transition, ghost, speed, moving, reduced, blend }) {
    background.lerp(skyColor.set(palette.sky), blend);
    if (last.clearcoat !== settings.clearcoat) setTrainClearcoat(settings.clearcoat);
    updateSky(settings, transition, ghost);
    updateTerrain(settings, chunks, ghost);
    updateReflection(settings, chunks);
    updateFog(settings, palette);
    setupPost(settings);
    if (lookPass) {
      lookPass.uniforms.blur.value =
        settings.blur && moving && !reduced ? Math.min(0.034, speed * 0.0011) : 0;
      lookPass.uniforms.grade.value = settings.grading ? 1 : 0;
    }
    last = settings;
    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  function dispose() {
    clearPost();
    clearSky();
    clearTerrain();
    updateReflection({}, new Map());
    updateFog({}, DISTRICTS[0]);
    setTrainClearcoat(false);
  }
  return { render, resize, dispose };
}
