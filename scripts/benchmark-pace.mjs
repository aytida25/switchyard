import console from 'node:console';
import process from 'node:process';
import { trialSpeed } from '../src/difficulty.mjs';
import {
  LENGTH,
  START_SPEED,
  choose,
  createRun,
  distanceMeters,
  section,
  step,
} from '../src/simulation.mjs';
import { FIXED_DT } from '../src/replay.mjs';

// Ideal safe-route driver: no simulated reaction delay or rendering slowdown.
// Compare the same seeds and track layout, not different random obstacle sets.
export function measurePace(seed, speedRule, junctions = 100) {
  const run = createRun(seed);
  let lastLockTime = null;
  const stages = [];
  let shortest = Infinity;
  let shortestAt = 0;
  do {
    const part = section(run.seed, run.target);
    const side = part.safe || part.cargo;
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
    const runs = Array.from({ length: 32 }, (_, index) => measurePace(index + 1, speedRule));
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
