import { LENGTH, crossing } from './simulation.mjs';

// The needle and the practice instructions must describe the same estimate
// of arrival, not the crossing train's current position.
export function crossingForecast(run, part) {
  const eta = Math.max(0, (part.index * LENGTH + part.check - run.d) / run.speed);
  return crossing(part, run.time + eta);
}
