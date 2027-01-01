import { LENGTH, sectionForRun, step, speedForProgress, trainX, trainY } from './simulation.mjs';
export const RECORD_DURATION = 2.25;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => {
  v = clamp(v, 0, 1);
  return v * v * (3 - 2 * v);
};
export function recordUpdate(best, alreadyCelebrated, score) {
  const broke = score > best;
  return { best: Math.max(best, score), broke, celebrate: broke && !alreadyCelebrated };
}
// Preserve the existing route and scoring rules. The actual simulation crawls
// through a verified-safe piece of the already-cleared track, never across a
// new fork or collision. Incoming trains/crossings slow on the same clock.
export function celebrationStep(run, dt, onStep) {
  if (run.dead || dt <= 0) return 0;
  const speed = speedForProgress(run.d, run.cleared),
    next = sectionForRun(run, run.target);
  const gap = run.target * LENGTH + next.fork - run.d;
  const buffer = Math.max(6, speed * 1.2);
  const delta = Math.min(dt * 0.22, (dt * 1.65) / speed, Math.max(0, gap - buffer) / speed);
  if (delta <= 0) return 0;
  const probe = {
    ...run,
    locks: { ...run.locks },
    lateLocks: { ...run.lateLocks },
    events: [...run.events],
  };
  step(probe, delta);
  if (
    probe.dead ||
    probe.lastLock !== run.lastLock ||
    probe.lastPass !== run.lastPass ||
    probe.score !== run.score ||
    probe.stage !== run.stage
  )
    return 0;
  Object.assign(run, probe);
  onStep?.(delta);
  return (speed * delta) / dt;
}
export function recordCamera(run, aspect, base, age, reduced = false, steady = false) {
  if (reduced || steady || age < 0 || age >= RECORD_DURATION) return base;
  const mix = smooth(age / 0.48) * smooth((RECORD_DURATION - age) / 0.82),
    portrait = aspect < 0.85;
  const x = trainX(run),
    y = trainY(run),
    side = x < 0 ? -1 : 1;
  const orbit = smooth(age / RECORD_DURATION),
    target = {
      x: x + side * (portrait ? 6.8 : 10.4) - side * orbit * 3.0,
      y: y + (portrait ? 9.8 : 6.8),
      z: portrait ? 13.4 : 11.4,
      lookX: x,
      lookY: y + 0.75,
      lookZ: 1.5,
      fov: portrait ? 54 : 48,
    };
  const plan = { ...base, overview: false };
  for (const k of Object.keys(target)) plan[k] = base[k] + (target[k] - base[k]) * mix;
  return plan;
}
const hash = (i, seed) => {
  const n = Math.sin(i * 73.17 + seed * 35.37) * 43758.5453;
  return n - Math.floor(n);
};
// Confetti follows the locomotive in local space. Steam puffs coincide with
// the two whistle pulses. Analytical motion is independent of frame rate.
export function recordParticles(seed, age, reduced = false) {
  if (age < 0 || age >= RECORD_DURATION) return [];
  const particles = [],
    count = reduced ? 12 : 36,
    fade = smooth((RECORD_DURATION - age) / 0.5);
  for (let i = 0; i < count; i++) {
    const delay = hash(i, seed + 1) * 0.32,
      t = age - delay;
    if (t < 0) continue;
    const a = hash(i, seed) * Math.PI * 2,
      v = 1.4 + hash(i, seed + 2) * 2.15;
    const height = 1.7 + (2.7 + hash(i, seed + 3) * 2.8) * t - 2.15 * t * t;
    if (height < 0.25) continue;
    particles.push({
      kind: 0,
      color: i % 4,
      x: Math.cos(a) * v * t,
      y: height,
      z: Math.sin(a) * v * t - 0.6,
      size: (0.09 + hash(i, seed + 4) * 0.11) * fade,
      angle: a + t * (3 + hash(i, seed + 5) * 6),
    });
  }
  for (let pulse = 0; pulse < 2; pulse++)
    for (let i = 0; i < (reduced ? 3 : 6); i++) {
      const t = age - (pulse === 0 ? 0.08 : 0.39) - i * 0.075;
      if (t < 0 || t > 0.92) continue;
      const a = hash(i + 44 * pulse, seed) * Math.PI * 2;
      particles.push({
        kind: 1,
        color: 0,
        x: Math.cos(a) * t * 0.4,
        y: 2.3 + t * 1.8,
        z: -0.9 + t * 0.8 + Math.sin(a) * t * 0.22,
        size: (0.18 + t * 0.46) * smooth((0.92 - t) / 0.35),
        angle: a + t,
      });
    }
  return particles;
}
export function recordSoundPlan() {
  const events = [];
  // Two upbeat steam-whistle calls, distinct from the danger horn.
  for (const [at, duration, root] of [
    [0.06, 0.24, 349.23],
    [0.4, 0.42, 392],
  ]) {
    for (const [ratio, vol] of [
      [1, 0.102],
      [1.5, 0.065],
      [2.02, 0.022],
    ])
      events.push({
        kind: 'tone',
        at,
        duration,
        freq: root * ratio,
        endFreq: root * ratio * 1.018,
        volume: vol,
        type: 'triangle',
        cutoff: 1650,
        attack: 0.045,
      });
    events.push({
      kind: 'noise',
      at: at - 0.025,
      duration: duration + 0.07,
      freq: 980,
      endFreq: 620,
      volume: 0.065,
      type: 'bandpass',
    });
  }
  for (const [i, freq] of [523.25, 659.25, 783.99, 1046.5].entries())
    events.push({
      kind: 'tone',
      at: 0.84 + i * 0.095,
      duration: 0.36,
      freq,
      endFreq: freq,
      volume: 0.038,
      type: 'sine',
      cutoff: 0,
      attack: 0.01,
    });
  return events;
}
