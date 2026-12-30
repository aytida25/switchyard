// A bounded cinematic timeline. It never advances the game simulation.
export const CRASH_DURATION = 1.3;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (x) => {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
};
const hash = (i, seed) => {
  const n = Math.sin(i * 112.63 + seed * 49.13) * 43758.5453;
  return n - Math.floor(n);
};
export function crashPose(age, speed = 5.8, hitWagon = false, direction = 1, reduced = false) {
  const t = clamp(age, 0, CRASH_DURATION),
    power = clamp(0.83 + speed / 30, 0.95, 1.55),
    s = direction < 0 ? -1 : 1;
  const engine = smooth((t - (hitWagon ? 0.13 : 0)) / 0.65),
    wagon = smooth((t - (hitWagon ? 0 : 0.09)) / 0.82);
  const recoil = Math.sin(Math.PI * smooth(t / 0.32)) * power;
  const jolt = reduced ? 0 : Math.exp(-t * 8.6) * Math.sin(t * 64) * power * 0.22;
  const resolve = reduced ? 0.48 : 1;
  return {
    cameraMix: reduced ? 0 : smooth(t / 0.65),
    shakeX: jolt,
    shakeY: reduced ? 0 : Math.exp(-t * 10.5) * Math.sin(t * 83) * power * 0.14,
    shakeZ: reduced ? 0 : Math.exp(-t * 9) * Math.cos(t * 58) * power * 0.11,
    engine: {
      x: s * engine * 0.68 * power * resolve,
      z: engine * 0.35 + recoil * 0.07,
      y: engine * 0.12,
      yaw: s * engine * 0.24 * resolve,
      roll: s * engine * 0.18 * resolve,
      pitch: -engine * 0.075,
    },
    wagon: {
      x: -s * wagon * 0.44 * power * resolve,
      z: -wagon * 0.16,
      y: wagon * 0.11,
      yaw: -s * wagon * 0.25 * resolve,
      roll: -s * wagon * 0.13 * resolve,
      pitch: wagon * 0.065,
    },
    opponent: {
      x: -s * engine * 0.23,
      z: -engine * 0.32,
      y: engine * 0.07,
      yaw: -s * engine * 0.09,
      roll: -s * engine * 0.07,
      pitch: engine * 0.035,
    },
  };
}
// Stable particles, independent of frame rate and screen refresh.
export function crashParticles(seed = 1, reduced = false) {
  const particles = [],
    counts = reduced ? [12, 6, 5] : [32, 14, 10];
  for (let kind = 0; kind < 3; kind++)
    for (let i = 0; i < counts[kind]; i++) {
      const k = kind * 100 + i,
        a = hash(k, seed) * Math.PI * 2,
        v =
          kind === 0
            ? 3.6 + hash(k, seed + 1) * 5
            : kind === 1
              ? 1.5 + hash(k, seed + 1) * 3.2
              : 0.3 + hash(k, seed + 1) * 0.8;
      particles.push({
        kind,
        delay: kind === 2 ? i * 0.042 : hash(k, seed + 4) * 0.095,
        life:
          kind === 0
            ? 0.4 + hash(k, seed + 5) * 0.56
            : kind === 1
              ? 0.81 + hash(k, seed + 5) * 0.43
              : 1.14,
        vx: Math.cos(a) * v,
        vz: Math.sin(a) * v,
        vy: kind === 2 ? 0.7 + hash(k, seed + 2) * 0.9 : 1.6 + hash(k, seed + 2) * 3.3,
        angle: a,
        spin: (hash(k, seed + 3) - 0.5) * 12,
        size:
          kind === 0
            ? 0.055 + hash(k, seed + 6) * 0.06
            : kind === 1
              ? 0.1 + hash(k, seed + 6) * 0.13
              : 0.26 + hash(k, seed + 6) * 0.17,
      });
    }
  return particles;
}
export function particlePose(p, age) {
  // Slow-motion look without altering the game's time or distance.
  const t = (age - p.delay) * 0.82,
    life = p.life;
  if (t < 0 || t >= life) return null;
  const u = t / life,
    smoke = p.kind === 2;
  return {
    x: p.vx * t,
    z: p.vz * t,
    y: smoke ? 0.28 + p.vy * t : Math.max(-0.36, p.vy * t - 4.6 * t * t),
    size: p.size * (smoke ? 1 + u * 2.2 : Math.max(0.02, 1 - u * 0.58)),
    alpha: (1 - u) * (smoke ? 0.39 : 1),
    angle: p.angle + t * p.spin,
    stretch: p.kind === 0 ? 2.2 + 2 * (1 - u) : 1,
  };
}
export function crashSoundPlan(speed = 5.8, reason = 'Oncoming train') {
  const p = clamp(0.86 + speed / 36, 1, 1.3),
    cross = reason === 'Crossing train';
  const events = [
    {
      kind: 'tone',
      at: 0,
      duration: 0.36,
      freq: 108,
      endFreq: 39,
      volume: 0.2 * p,
      type: 'triangle',
      cutoff: 480,
      attack: 0.005,
    },
    {
      kind: 'noise',
      at: 0,
      duration: 0.29,
      freq: 270,
      endFreq: 105,
      volume: 0.32 * p,
      type: 'lowpass',
    },
    {
      kind: 'noise',
      at: 0.018,
      duration: 0.23,
      freq: 1450,
      endFreq: 520,
      volume: 0.22 * p,
      type: 'bandpass',
    },
    {
      kind: 'noise',
      at: 0.075,
      duration: 0.42,
      freq: 770,
      endFreq: 360,
      volume: 0.17 * p,
      type: 'bandpass',
    },
    // Two falling, inharmonic wheel squeals through filtered resonators.
    {
      kind: 'tone',
      at: 0.09,
      duration: 0.52,
      freq: cross ? 1330 : 1550,
      endFreq: 710,
      volume: 0.039 * p,
      type: 'triangle',
      cutoff: 2400,
      attack: 0.028,
    },
    {
      kind: 'tone',
      at: 0.14,
      duration: 0.4,
      freq: 1060,
      endFreq: 415,
      volume: 0.028 * p,
      type: 'sawtooth',
      cutoff: 1500,
      attack: 0.026,
    },
    {
      kind: 'noise',
      at: 0.13,
      duration: 0.56,
      freq: 2100,
      endFreq: 690,
      volume: 0.12 * p,
      type: 'bandpass',
    },
    {
      kind: 'tone',
      at: 0.055,
      duration: 0.48,
      freq: 421,
      endFreq: 382,
      volume: 0.047 * p,
      type: 'sine',
      attack: 0.006,
    },
    {
      kind: 'tone',
      at: 0.08,
      duration: 0.38,
      freq: 673,
      endFreq: 603,
      volume: 0.028 * p,
      type: 'sine',
      attack: 0.008,
    },
    {
      kind: 'tone',
      at: 0.09,
      duration: 0.31,
      freq: 1048,
      endFreq: 931,
      volume: 0.019 * p,
      type: 'sine',
      attack: 0.01,
    },
  ];
  // Irregular debris clinks settle before the menu appears.
  for (let i = 0; i < 7; i++) {
    const at = 0.19 + i * 0.101 + hash(i, 2) * 0.04,
      vol = (1 - i / 8) * 0.094 * p;
    events.push({
      kind: 'noise',
      at,
      duration: 0.08 + hash(i, 5) * 0.055,
      freq: 850 + hash(i, 8) * 900,
      endFreq: 500 + hash(i, 9) * 550,
      volume: vol,
      type: 'bandpass',
    });
    events.push({
      kind: 'tone',
      at: at + 0.013,
      duration: 0.11,
      freq: 275 + hash(i, 12) * 470,
      endFreq: 180 + hash(i, 13) * 360,
      volume: vol * 0.34,
      type: 'triangle',
      cutoff: 1600,
      attack: 0.004,
    });
  }
  return events;
}

// Ghost wrecks are cosmetic: the opposing train comes to rest off the track.
// The player continues along the original simulation route.
export function ghostWreckPose(age, direction = 1, car = 0, reduced = false) {
  const t = smooth(age / 1.25);
  const sign = direction < 0 ? -1 : 1;
  const force = reduced ? 0.7 : 1;
  return {
    x: sign * t * (2.4 + car * 0.3),
    y: t * (0.18 + car * 0.03) + Math.sin(t * Math.PI) * 0.9 * force,
    z: t * (0.55 + car * 0.3),
    yaw: sign * t * (0.7 + car * 0.2),
    roll: sign * t * (0.92 + car * 0.13) * force,
    pitch: -t * 0.17,
  };
}
