import console from 'node:console';
import process from 'node:process';
import { trialSpeed } from '../src/difficulty.mjs';
import { crossingForecast } from '../src/crossingForecast.mjs';
import {
  LENGTH,
  START_SPEED,
  choose,
  createRun,
  distanceMeters,
  sectionForRun,
  timedBranch,
  step,
} from '../src/simulation.mjs';
import { FIXED_DT } from '../src/replay.mjs';

// Ideal safe-route driver: no simulated reaction delay or rendering slowdown.
// Use matching seeds and distance targets, including the trial-specific phrases.
export function measurePace(seed, speedRule, junctions = 100, trialRoute = false) {
  const run = createRun(seed, { trialRoute });
  let lastLockTime = null;
  const stages = [];
  let shortest = Infinity;
  let shortestAt = 0;
  do {
    const part = sectionForRun(run, run.target);
    let side = part.safe || part.cargo;
    if (part.dual) {
      const left = crossingForecast(run, timedBranch(part, -1));
      const right = crossingForecast(run, timedBranch(part, 1));
      side = Math.abs(left.position) >= Math.abs(right.position) ? -1 : 1;
    }
    if (run.selection !== side) choose(run);
    step(run, FIXED_DT, speedRule);
    for (const event of run.events) {
      if (event.type === 'lock') {
        if (lastLockTime !== null && run.time - lastLockTime < shortest) {
          shortest = run.time - lastLockTime;
          shortestAt = event.index;
        }
        lastLockTime = run.time;
      }
      if (event.type === 'stage')
        stages.push({
          level: event.level + 1,
          seconds: Number(run.time.toFixed(1)),
          multiplier: Number((run.speed / START_SPEED).toFixed(2)),
          junctionSeconds: Number((LENGTH / run.speed).toFixed(2)),
        });
    }
    run.events.length = 0;
  } while (!run.dead && run.cleared < junctions && run.time < 1800);
  return {
    cleared: run.cleared,
    distance: distanceMeters(run),
    reason: run.reason,
    shortest: Number(shortest.toFixed(3)),
    shortestAt,
    stages,
  };
}

if (process.argv[1]?.endsWith('benchmark-pace.mjs')) {
  for (const [name, speedRule] of [
    ['current', undefined],
    ['trial', trialSpeed],
  ]) {
    const runs = Array.from({ length: 32 }, (_, index) =>
      measurePace(index + 1, speedRule, 100, name === 'trial'),
    );
    console.log(
      JSON.stringify({
        name,
        seed2: runs[1],
        finished: runs.filter((run) => run.cleared === 100).length,
        shortest: Math.min(...runs.map((run) => run.shortest)),
        crashes: runs
          .map((run, index) => ({ seed: index + 1, reason: run.reason, cleared: run.cleared }))
          .filter((run) => run.reason),
      }),
    );
  }
}
