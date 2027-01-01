import { CROSSING_BLOCK_RADIUS, CROSSING_TRAVEL, LENGTH, crossing } from './simulation.mjs';
import { trialCrossingTime } from './difficulty.mjs';

// The needle and the practice instructions must describe the same estimate
// of arrival, not the crossing train's current position.
export function crossingForecast(run, part) {
  if (run.trialRoute) return crossing(part, trialCrossingTime(run, part));
  const eta = Math.max(0, (part.index * LENGTH + part.check - run.d) / run.speed);
  return crossing(part, run.time + eta);
}

// Exact angular boundaries for the gauge ring; no segment-rounding mismatch.
const edge = Math.acos(CROSSING_BLOCK_RADIUS / CROSSING_TRAVEL);
export const CROSSING_ARCS = [
  [0, edge, false],
  [edge, Math.PI - edge, true],
  [Math.PI - edge, Math.PI + edge, false],
  [Math.PI + edge, 2 * Math.PI - edge, true],
  [2 * Math.PI - edge, 2 * Math.PI, false],
];
