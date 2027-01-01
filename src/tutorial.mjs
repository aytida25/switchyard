import { LENGTH, sectionForRun, speedForProgress } from './simulation.mjs';
import { crossingForecast } from './crossingForecast.mjs';

export const TUTORIAL_SEED = 2;
export const TUTORIAL_JUNCTIONS = 4;

const LESSONS = [
  { title: 'Read the oncoming train', detail: 'The clear branch avoids the incoming locomotive.' },
  {
    title: 'Choose the next branch',
    detail: 'Switch before the rails split. A locked train stays on its route.',
  },
  {
    title: 'Collect bonus cargo',
    detail: 'Both branches are clear. The cargo branch earns extra points.',
  },
];

export function tutorialGoal(run) {
  if (run.target >= TUTORIAL_JUNCTIONS) return null;
  const part = sectionForRun(run, run.target);
  const forecast = part.risk ? crossingForecast(run, part) : null;
  return {
    side: forecast && !forecast.blocked ? part.risk : part.safe || part.cargo,
    stopAt: run.target * LENGTH + part.fork - 4,
    forecast,
  };
}

export function tutorialGuide(run) {
  const goal = tutorialGoal(run);
  if (!goal)
    return {
      lesson: TUTORIAL_JUNCTIONS,
      total: TUTORIAL_JUNCTIONS,
      side: 0,
      selected: true,
      title: 'Clear the final junction',
      detail: 'Keep going. Your practice is almost complete.',
    };
  return {
    lesson: run.target + 1,
    total: TUTORIAL_JUNCTIONS,
    side: goal.side,
    selected: run.selection === goal.side,
    ...(goal.forecast
      ? {
          title: 'Time the crossing',
          detail: goal.forecast.blocked
            ? 'Needle in red: take the clear branch. Green predicts a clear crossing.'
            : 'Needle in green: take the timed branch for +4 pts. In red, use the clear branch.',
        }
      : LESSONS[run.target]),
  };
}

// Tutorial only: allow reading time without ever moving an already-locked
// locomotive or altering normal simulation speed/verification.
export function tutorialDelta(run, dt) {
  const delta = dt * 0.85;
  const goal = tutorialGoal(run);
  if (!goal || run.selection === goal.side) return delta;
  const gap = Math.max(0, goal.stopAt - run.d);
  return Math.min(delta, gap / speedForProgress(run.d, run.cleared));
}
