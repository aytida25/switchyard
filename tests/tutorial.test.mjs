import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LENGTH, createRun, choose, section, step } from '../src/simulation.mjs';
import { crossingForecast } from '../src/crossingForecast.mjs';
import { TUTORIAL_SEED, tutorialDelta, tutorialGoal, tutorialGuide } from '../src/tutorial.mjs';

test('timed lesson follows the needle forecast, not the current crossing position', () => {
  const run = createRun(TUTORIAL_SEED);
  run.target = 3;
  run.d = 3 * LENGTH - 5;
  const part = section(run.seed, run.target);
  const eta = (part.index * LENGTH + part.check - run.d) / run.speed;
  for (const phase of [0, 0.25, 0.5, 0.75]) {
    run.time = (phase + 2 - part.offset) * part.cycle - eta;
    const forecast = crossingForecast(run, part);
    const blocked = phase === 0.25 || phase === 0.75;
    const goal = tutorialGoal(run);
    assert.equal(forecast.blocked, blocked);
    assert.equal(goal.side, blocked ? part.safe : part.risk);
    assert.match(tutorialGuide(run).detail, blocked ? /Needle in red/ : /Needle in green/);
    assert.deepEqual(goal.forecast, forecast);
  }
});

test('the real practice crossing awards +4 safely at different frame rates', () => {
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 0.05, 0.07]) {
    const run = createRun(TUTORIAL_SEED);
    for (let frame = 0; frame < 6000 && !run.dead && run.cleared < 4; frame++) {
      const goal = tutorialGoal(run);
      if (goal && run.selection !== goal.side) choose(run);
      step(run, tutorialDelta(run, dt));
    }
    assert.equal(run.dead, false);
    assert.equal(run.cleared, 4);
    assert.equal(run.risky, 1);
    assert.equal(run.score, 9);
  }
});
