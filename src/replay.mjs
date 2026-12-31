import { choose, createRun, step, distanceMeters } from './simulation.mjs';

export const REPLAY_VERSION = 2;
export const MAX_REPLAY_EVENTS = 100000;
export const MAX_REPLAY_SECONDS = 900;

// Record the exact simulation delta, not real-world or rendering time.
// A zero is one track-switch input; positive values advance the simulation.
export function createReplayRecorder(seed, invincible) {
  if (invincible) return null;
  const events = [];
  let seconds = 0;
  let eligible = true;
  return {
    add(delta) {
      if (!eligible) return;
      seconds += delta;
      if (events.length >= MAX_REPLAY_EVENTS || seconds > MAX_REPLAY_SECONDS) {
        eligible = false;
        events.length = 0;
        return;
      }
      events.push(delta);
    },
    complete(run, retired = false) {
      if (!eligible || (!run.dead && !retired) || run.invincible || distanceMeters(run) <= 0)
        return null;
      return {
        version: retired && !run.dead ? 3 : REPLAY_VERSION,
        seed,
        events: [...events],
        score: run.score,
        distance: distanceMeters(run),
      };
    },
  };
}

export function verifyReplay(proof) {
  if (proof?.version === 4) return verifyFixedReplay(proof);
  if (
    !proof ||
    ![1, REPLAY_VERSION, 3].includes(proof.version) ||
    !Number.isInteger(proof.seed) ||
    proof.seed < 0 ||
    proof.seed > 0xffffffff ||
    !Number.isInteger(proof.score) ||
    proof.score < 0 ||
    (proof.version === 1 && proof.score === 0) ||
    (proof.version >= REPLAY_VERSION &&
      (!Number.isSafeInteger(proof.distance) || proof.distance <= 0)) ||
    !Array.isArray(proof.events) ||
    proof.events.length === 0 ||
    proof.events.length > MAX_REPLAY_EVENTS
  )
    return null;

  let seconds = 0;
  for (const delta of proof.events) {
    if (!Number.isFinite(delta) || delta < 0 || delta > 0.07) return null;
    seconds += delta;
    if (seconds > MAX_REPLAY_SECONDS) return null;
  }

  const run = createRun(proof.seed);
  for (const delta of proof.events) {
    if (run.dead) return null;
    if (delta === 0) choose(run);
    else step(run, delta);
    run.events.length = 0;
  }
  if ((proof.version === 3 ? run.dead : !run.dead) || run.score !== proof.score) return null;
  const distance = distanceMeters(run);
  if (distance <= 0 || (proof.version >= REPLAY_VERSION && proof.distance !== distance))
    return null;
  return { score: run.score, stage: run.stage + 1, distance };
}

// Fixed-step proofs contain only the number of elapsed simulation ticks and
// the positions of switch inputs. Rendering cadence and slow motion are not
// part of the proof. Keep legacy readers for already queued runs.
export const FIXED_DT = 1 / 30;
export const MAX_FIXED_TICKS = 30 * 60 * 45;
export const MAX_FIXED_SWITCHES = 20000;
export function createFixedRecorder(seed, saved = null) {
  let ticks = saved?.ticks ?? 0;
  const switches = [...(saved?.switches ?? [])];
  let eligible = true;
  return {
    add(delta) {
      if (delta === 0) {
        if (switches.length >= MAX_FIXED_SWITCHES) eligible = false;
        if (eligible) switches.push(ticks);
      } else {
        ticks++;
        if (ticks > MAX_FIXED_TICKS) eligible = false;
      }
    },
    checkpoint() {
      return eligible ? { version: 4, seed, ticks, switches: [...switches] } : null;
    },
    complete(run, retired = false) {
      if (!eligible || (!run.dead && !retired) || run.invincible || distanceMeters(run) <= 0)
        return null;
      return {
        ...this.checkpoint(),
        retired: !run.dead,
        score: run.score,
        distance: distanceMeters(run),
      };
    },
  };
}

export function validFixedTrace(trace) {
  if (
    trace?.version !== 4 ||
    !Number.isInteger(trace.seed) ||
    trace.seed < 0 ||
    trace.seed > 0xffffffff ||
    !Number.isInteger(trace.ticks) ||
    trace.ticks < 0 ||
    trace.ticks > MAX_FIXED_TICKS ||
    !Array.isArray(trace.switches) ||
    trace.switches.length > MAX_FIXED_SWITCHES
  )
    return false;
  let previous = 0;
  for (const tick of trace.switches) {
    if (!Number.isInteger(tick) || tick < previous || tick > trace.ticks) return false;
    previous = tick;
  }
  return true;
}

export function restoreFixedTrace(trace) {
  if (!validFixedTrace(trace)) return null;
  const run = createRun(trace.seed);
  let index = 0;
  for (let tick = 0; tick <= trace.ticks; tick++) {
    while (trace.switches[index] === tick) {
      if (!choose(run)) return null;
      index++;
    }
    run.events.length = 0;
    if (tick === trace.ticks) break;
    if (run.dead) return null;
    step(run, FIXED_DT);
  }
  run.events.length = 0;
  return run;
}

function verifyFixedReplay(proof) {
  if (
    typeof proof.retired !== 'boolean' ||
    !Number.isSafeInteger(proof.score) ||
    proof.score < 0 ||
    !Number.isSafeInteger(proof.distance) ||
    proof.distance <= 0
  )
    return null;
  const run = restoreFixedTrace(proof);
  if (
    !run ||
    run.dead === proof.retired ||
    run.score !== proof.score ||
    distanceMeters(run) !== proof.distance
  )
    return null;
  return { score: run.score, stage: run.stage + 1, distance: proof.distance };
}
