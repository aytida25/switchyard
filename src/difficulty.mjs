import { LENGTH, START, START_SPEED } from './simulation.mjs';
import { FIXED_DT } from './replay.mjs';

// Trial 2: retain a gentle opening but accelerate through the middle game.
// Both terms have zero slope at their ceilings. This is never used for ranked runs.
export const TRIAL_SPEED_LIMIT = START_SPEED * 3.4;
export const TRIAL_RAMP_DISTANCE = 1600;
const BOOST_START = 200;
const BOOST_END = 1500;
const clamp = (value) => Math.max(0, Math.min(1, value));

export function trialSpeed(distance) {
  const travelled = Math.max(0, distance - START);
  const base = clamp(travelled / TRIAL_RAMP_DISTANCE);
  const boost = clamp((travelled - BOOST_START) / (BOOST_END - BOOST_START));
  return Math.min(
    TRIAL_SPEED_LIMIT,
    START_SPEED * (1 + 1.6 * (1 - (1 - base) ** 3) + 0.8 * boost * boost * (3 - 2 * boost)),
  );
}

// Trial physics runs at a fixed tick rate and speed depends only on distance.
// Project those same ticks to the exact crossing line, not constant-speed ETA.
export function trialCrossingTime(run, part) {
  const target = part.index * LENGTH + part.check;
  let distance = run.d;
  let time = run.time;
  while (distance < target) {
    const speed = trialSpeed(distance);
    const delta = Math.min(FIXED_DT, (target - distance) / speed);
    time += delta;
    if (delta < FIXED_DT) break;
    distance += speed * FIXED_DT;
  }
  return time;
}
