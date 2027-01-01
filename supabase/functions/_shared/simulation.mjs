export const LENGTH = 26,
  FORK = 4,
  CHECK = 14,
  OFFSET = 5.5,
  START = -13;
// One world unit represents ten metres of forward railway progress.
export function distanceMeters(run) {
  return Math.max(0, Math.floor((run.d - START) * 10 + 1e-9));
}
export const START_SPEED = 5.8,
  SOFT_SPEED = START_SPEED * 3,
  STAGE_LENGTH = 10;
export const STAGES = ['Forest', 'Freight yard', 'Snow pass', 'Neon city'];
export function stageAt(index) {
  const level = Math.floor(Math.max(0, index) / STAGE_LENGTH);
  return { level, theme: level % STAGES.length, name: STAGES[level % STAGES.length] };
}
export function speedForProgress(distance, cleared) {
  const raw = START_SPEED + Math.max(0, distance - START) * 0.017 + cleared * 0.045;
  return raw <= SOFT_SPEED
    ? raw
    : SOFT_SPEED + START_SPEED * Math.log1p((raw - SOFT_SPEED) / START_SPEED);
}
export function pace(speed) {
  const multiplier = speed / START_SPEED;
  return {
    label: (Math.floor(multiplier * 10 + 1e-9) / 10).toFixed(1) + '×',
    progress: 100 * (multiplier - Math.floor(multiplier)),
  };
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (x) => {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
};
export function railX(local, side, part = null) {
  const fork = part?.fork ?? FORK,
    end = 24.6;
  if (local <= fork || local >= end) return 0;
  const peak = part?.peak ?? 10,
    merge = part?.merge ?? 17;
  const profile =
    local < peak
      ? smooth((local - fork) / (peak - fork))
      : local < merge
        ? 1
        : 1 - smooth((local - merge) / (end - merge));
  const shape = part?.shape ?? 0,
    mirror = part?.mirror ?? 1;
  const width =
    shape === 1 ? (side === mirror ? 3.9 : 6.7) : shape === 2 ? 4.65 : shape === 3 ? 6.1 : OFFSET;
  const bend =
    shape === 2 ? mirror * 2.15 * Math.sin((Math.PI * (local - fork)) / (end - fork)) * profile : 0;
  return side * width * profile + bend;
}
function random(seed, index, salt = 0) {
  let x = (seed ^ Math.imul(index + 101, 0x9e3779b1) ^ Math.imul(salt + 1, 0x85ebca6b)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
export function railY(local, side, part = null) {
  if (!part?.high || side !== part.high || local <= part.fork || local >= 24.6) return 0;
  const profile =
    local < part.peak
      ? smooth((local - part.fork) / (part.peak - part.fork))
      : local < part.merge
        ? 1
        : 1 - smooth((local - part.merge) / (24.6 - part.merge));
  return 2.4 * profile;
}
// Repeatable six-junction phrases vary the pressure and recovery beats.
// The trial introduces paired crossings only after the player has learned
// single crossings and reaches the third district.
const TRIAL_PHRASES = [
  ['traffic', 'cargo', 'traffic', 'timed', 'traffic', 'traffic'],
  ['traffic', 'timed', 'traffic', 'traffic', 'cargo', 'traffic'],
  ['cargo', 'traffic', 'traffic', 'timed', 'traffic', 'traffic'],
];
const ADVANCED_PHRASES = [
  ['traffic', 'dual', 'traffic', 'cargo', 'timed', 'traffic'],
  ['timed', 'traffic', 'traffic', 'dual', 'traffic', 'cargo'],
  ['traffic', 'traffic', 'dual', 'traffic', 'timed', 'traffic'],
  ['dual', 'traffic', 'timed', 'traffic', 'traffic', 'dual'],
];
function trialEncounter(seed, index) {
  if (index < 10) return null;
  const relative = index - 10;
  const block = Math.floor(relative / 6);
  const phrases = block < 2 ? TRIAL_PHRASES : ADVANCED_PHRASES;
  const phrase = phrases[Math.floor(random(seed, block, 15) * phrases.length)];
  return phrase[relative % 6];
}
export function section(seed, index, trialRoute = false) {
  if (index < 0) return null;
  const stage = stageAt(index);
  const q = random(seed, index, 4);
  const encounter = trialRoute ? trialEncounter(seed, index) : null;
  const dual = encounter === 'dual';
  const risk = encounter
    ? encounter === 'timed' || dual
    : index === 3 || (index >= 4 && q < 0.27 + stage.theme * 0.035);
  const both = encounter
    ? encounter === 'cargo'
    : index === 2 || (index >= 4 && !risk && q < 0.45 + stage.theme * 0.035);
  const safe = index === 0 ? 1 : random(seed, index, 1) < 0.5 ? -1 : 1;
  const kind =
    index === 0
      ? 'passenger'
      : ['passenger', 'freight', 'express', 'maintenance'][Math.floor(random(seed, index, 2) * 4)];
  const cars = kind === 'freight' ? 2 : kind === 'passenger' ? 1 : 0;
  const ratio = { passenger: 0.82, freight: 0.73, express: 1.04, maintenance: 0.76 }[kind];
  const shape = dual
    ? 3
    : index === 0
      ? 0
      : index === 1
        ? 1
        : Math.floor(random(seed, index, 5) * 4);
  const fork = [4, 3.1, 5.6, 4.7][shape],
    check = [14, 13.2, 15.6, 14.9][shape];
  const peak = [10, 8.8, 11.5, 10.4][shape],
    merge = [17, 18.4, 19.1, 18][shape];
  const high =
    !risk && index >= 6 && random(seed, index, 9) < 0.23
      ? random(seed, index, 10) < 0.5
        ? -1
        : 1
      : 0;
  const tunnel = !risk && !both && !high && index >= 8 && random(seed, index, 11) < 0.24;
  return {
    index,
    stage,
    shape,
    high,
    tunnel,
    cars,
    ratio,
    mirror: random(seed, index, 6) < 0.5 ? -1 : 1,
    fork,
    check,
    peak,
    merge,
    safe: both || dual ? 0 : safe,
    ...(dual ? { dual: true } : {}),
    hazard: risk || both ? 0 : -safe,
    risk: risk ? -safe : 0,
    kind,
    cargo: both ? (random(seed, index, 3) < 0.5 ? 1 : -1) : 0,
    cycle: 4.2 - stage.theme * 0.35 + random(seed, index, 7) * 0.7,
    offset: random(seed, index, 8),
  };
}
export const CROSSING_TRAVEL = 3.75;
export const CROSSING_BLOCK_RADIUS = 1.9;
// A crossing train shuttles across the amber branch. The same exact
// position drives the drawing, safety indicator and collision result.
export function crossing(part, time) {
  const phase = (((time / part.cycle + part.offset) % 1) + 1) % 1;
  const position = CROSSING_TRAVEL * Math.cos(phase * Math.PI * 2);
  return { phase, position, blocked: Math.abs(position) <= CROSSING_BLOCK_RADIUS };
}
// Both drawing and the simulation use this view for a timed branch. A
// quarter-cycle offset makes the two blocked windows mutually exclusive.
export function timedBranch(part, side) {
  if (part?.risk === side) return part;
  if (part?.dual && side === -part.risk)
    return { ...part, risk: side, offset: (part.offset + 0.25) % 1 };
  return null;
}
export function sectionForRun(run, index) {
  return section(run.seed, index, run.trialRoute);
}
export function createRun(seed = 1, { invincible = false, trialRoute = false } = {}) {
  return {
    seed: seed >>> 0,
    invincible,
    ...(trialRoute ? { trialRoute: true } : {}),
    d: START,
    time: 0,
    speed: START_SPEED,
    score: 0,
    cleared: 0,
    risky: 0,
    cargo: 0,
    stage: 0,
    dead: false,
    reason: '',
    crash: null,
    ghostWrecks: {},
    ghostImpact: null,
    switches: 0,
    lastSwitchD: -1e9,
    lateLocks: {},
    nearMisses: 0,
    selection: -1,
    target: 0,
    locks: {},
    lastPass: -1,
    lastLock: -1,
    events: [],
  };
}
export function choose(s) {
  if (s.dead) return false;
  s.selection *= -1;
  s.switches++;
  s.lastSwitchD = s.d;
  s.events.push({ type: 'switch', index: s.target, side: s.selection });
  return true;
}
export function trainX(s, z = s.d) {
  const i = Math.floor(z / LENGTH);
  if (i < 0) return 0;
  return railX(z - i * LENGTH, s.locks[i] ?? s.selection, sectionForRun(s, i));
}
export function trainY(s, z = s.d) {
  const i = Math.floor(z / LENGTH);
  return i < 0 ? 0 : railY(z - i * LENGTH, s.locks[i] ?? s.selection, sectionForRun(s, i));
}
/** Every incoming consist follows connected rails from the distant side of the
 * world, through its blocked branch, and out behind the player. Speeds are
 * varied by train type and coupled to distance so encounters stay solvable. */
export function opponent(s, part) {
  if (!part?.hazard) return null;
  const anchor = part.index * LENGTH + part.check;
  return {
    id: part.index,
    side: part.hazard,
    d: anchor + (anchor - s.d) * part.ratio,
    cars: part.cars,
    ratio: part.ratio,
    kind: part.kind,
  };
}
export function incomingPose(s, origin, z) {
  const i = Math.floor(z / LENGTH),
    p = sectionForRun(s, i);
  if (!p) return { x: 0, y: 0 };
  const side = i === origin.index ? origin.hazard : p.risk && !p.dual ? p.safe : origin.hazard;
  return { x: railX(z - i * LENGTH, side, p), y: railY(z - i * LENGTH, side, p) };
}
export function trainAngle(s) {
  return Math.atan2(trainX(s, s.d + 0.14) - trainX(s, s.d - 0.14), 0.28);
}
function crash(s, reason, i, contact = {}) {
  const playerZ = contact.playerZ ?? s.d;
  const impact = {
    index: i,
    reason,
    playerZ,
    hitWagon: playerZ < s.d - 1,
    impactZ: contact.impactZ ?? playerZ + 0.7,
    impactX: contact.impactX ?? trainX(s, playerZ),
    impactY: contact.impactY ?? trainY(s, playerZ),
    car: contact.car ?? 0,
    time: s.time,
    trafficD: contact.trafficD ?? null,
    direction: contact.direction ?? ((s.locks[i] ?? s.selection) < 0 ? -1 : 1),
  };
  if (s.invincible) {
    if (s.ghostWrecks[i]) return;
    s.ghostWrecks[i] = impact;
    s.ghostImpact = impact;
    s.events.push({ type: 'ghostCrash', reason, index: i, contact: impact });
    return;
  }
  s.dead = true;
  s.reason = reason;
  s.crash = impact;
  s.events.push({ type: 'crash', reason, index: i, contact: impact });
}
function advance(s, delta) {
  const prior = s.d,
    oldTime = s.time,
    next = prior + s.speed * delta;
  for (let i = Math.max(0, Math.floor(prior / LENGTH)); i <= Math.floor(next / LENGTH); i++) {
    const p = sectionForRun(s, i),
      fork = i * LENGTH + p.fork;
    if (prior < fork && next >= fork && s.lastLock < i) {
      s.locks[i] = s.selection;
      s.lastLock = i;
      s.target = i + 1;
      s.lateLocks[i] =
        s.lastSwitchD >= fork - Math.max(2.5, s.speed * 0.65) && s.lastSwitchD < fork;
      s.selection = s.locks[i];
      s.events.push({ type: 'lock', index: i, side: s.locks[i] });
      delete s.locks[i - 3];
      delete s.lateLocks[i - 3];
    }
  }
  s.d = next;
  s.time = oldTime + delta;
  // Check the same engine and wagon positions rendered on the railway.
  // Small distance substeps prevent high-speed tunnelling through a train.
  // Ghost runs derail incoming trains without ending the run.
  const index = Math.floor(s.d / LENGTH);
  if (s.invincible) delete s.ghostWrecks[index - 4];
  for (let i = Math.max(0, index - 1); i <= index + 1; i++) {
    if (s.invincible && s.ghostWrecks[i]) continue;
    const p = sectionForRun(s, i),
      t = opponent(s, p);
    if (!t || Math.abs(t.d - s.d) > 14) continue;
    for (const playerZ of [s.d, s.d - 3.3]) {
      const px = trainX(s, playerZ),
        py = trainY(s, playerZ);
      for (let j = 0; j <= t.cars; j++) {
        const z = t.d + j * 3.2;
        if (Math.abs(z - playerZ) > 2.55) continue;
        const pos = incomingPose(s, p, z);
        if (Math.abs(px - pos.x) < 1.5 && Math.abs(py - pos.y) < 1.45) {
          crash(s, 'Oncoming train', i, {
            playerZ,
            impactZ: (z + playerZ) / 2,
            impactX: (px + pos.x) / 2,
            impactY: (py + pos.y) / 2,
            car: j,
            trafficD: t.d,
            direction: px === pos.x ? p.hazard || 1 : Math.sign(px - pos.x),
          });
          if (!s.invincible) return;
          break;
        }
      }
      if (s.invincible && s.ghostWrecks[i]) break;
    }
  }
  for (let i = Math.max(0, Math.floor(prior / LENGTH)); i <= Math.floor(next / LENGTH); i++) {
    const p = sectionForRun(s, i),
      check = i * LENGTH + p.check;
    if (prior < check && next >= check && s.lastPass < i) {
      const chosen = s.locks[i] ?? s.selection,
        arrival = oldTime + (check - prior) / s.speed;
      const gate = timedBranch(p, chosen);
      const timed = Boolean(gate);
      if (p.hazard === chosen || (gate && crossing(gate, arrival).blocked)) {
        if (!s.invincible) {
          s.d = check - 0.02;
          s.time = arrival;
          crash(s, timed ? 'Crossing train' : 'Oncoming train', i);
          return;
        }
        crash(s, timed ? 'Crossing train' : 'Oncoming train', i, {
          trafficD: timed ? null : opponent(s, p)?.d,
        });
      }
      s.lastPass = i;
      const near = !!p.hazard && !!s.lateLocks[i],
        bonus = timed ? 3 : near ? 2 : p.cargo === chosen ? 2 : 0;
      s.score += 1 + bonus;
      s.cleared++;
      if (timed) s.risky++;
      else if (near) s.nearMisses++;
      else if (bonus) s.cargo++;
      s.events.push({ type: 'clear', score: s.score, bonus, timed, near, index: i });
    }
  }
  const nextStage = stageAt(index);
  if (nextStage.level !== s.stage) {
    s.stage = nextStage.level;
    s.events.push({ type: 'stage', ...nextStage });
  }
}
export function step(s, dt, speedRule = speedForProgress) {
  if (s.dead || !Number.isFinite(dt) || dt <= 0) return s;
  s.speed = speedRule(s.d, s.cleared);
  let left = Math.min(dt, 0.1),
    limit = Math.min(0.012, 0.42 / (s.speed * 2.1));
  while (left > 1e-8 && !s.dead) {
    const delta = Math.min(limit, left);
    advance(s, delta);
    left -= delta;
  }
  return s;
}
