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
