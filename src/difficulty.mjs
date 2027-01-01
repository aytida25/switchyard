import { START, START_SPEED } from './simulation.mjs';

// Trial curve for Phase 2.2. Ease out of acceleration continuously so stage
// changes and bonus/clear events never cause a jump in speed.
export const TRIAL_SPEED_LIMIT = START_SPEED * 2.6;
export const TRIAL_RAMP_DISTANCE = 1900;
export const PACE_TEST_SEED = 2;

export function trialSpeed(distance) {
  const progress = Math.min(1, Math.max(0, (distance - START) / TRIAL_RAMP_DISTANCE));
  return Math.min(
    TRIAL_SPEED_LIMIT,
    START_SPEED + (TRIAL_SPEED_LIMIT - START_SPEED) * (1 - (1 - progress) ** 3),
  );
}
