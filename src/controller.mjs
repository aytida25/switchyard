import {
  LENGTH,
  START_SPEED,
  STAGES,
  pace,
  sectionForRun,
  timedBranch,
  createRun,
  choose,
  trainX,
  step,
  opponent,
  distanceMeters,
} from './simulation.mjs';
import { createCanvasRenderer } from './renderer.mjs';
import { createSound } from './sound.mjs';
import { CRASH_DURATION } from './crash.mjs';
import { RECORD_DURATION, celebrationStep } from './record.mjs';
import { createReplayRecorder, createFixedRecorder, FIXED_DT, MAX_FIXED_TICKS } from './replay.mjs';
import { readGarage, saveGarage, earnPoints, chooseTrain } from './shop.mjs';
import { TUTORIAL_SEED, TUTORIAL_JUNCTIONS, tutorialDelta, tutorialGuide } from './tutorial.mjs';
import { TRIAL_SPEED_LIMIT, trialSpeed } from './difficulty.mjs';
const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    /* Preferences still work in memory when browser storage is unavailable. */
  }
};
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const CHEAT_CODES = new Map([
  ['GHOSTTRAIN', true],
  ['NORMAL', false],
]);
export const initialSnapshot = {
  mode: 'ready',
  invincible: false,
  completedReplay: null,
  completedRunId: null,
  points: 0,
  distance: 0,
  garage: { balance: 0, owned: ['golden'], selected: 'golden' },
  earned: 0,
  wreckCount: 0,
  practice: false,
  paceTest: false,
  dualCrossing: false,
  tutorial: null,
  recovered: false,
  checkpointFailed: false,
  bestDistance: 0,
  stage: 1,
  stageName: 'Forest',
  pace: '1.0×',
  progress: 0,
  nextSide: 'LEFT',
  kind: 'clear',
  sound: true,
  music: true,
  feedback: '',
  record: false,
  celebration: false,
  reason: '',
  risky: 0,
};

/** One imperative, frame-rate-independent controller. React receives only UI snapshots. */
export function createGameController(
  canvas,
  onChange,
  {
    rendererFactory = createCanvasRenderer,
    soundFactory = createSound,
    cloudGarage = false,
    onCompleted = () => null,
    initialGarage = null,
    bestStorageKey = 'switchyard-distance-best-v1',
    initialBest = 0,
    checkpoint = null,
    takeTicket = null,
    canStart = null,
  } = {},
) {
  const savedBest = Number(read(bestStorageKey, 0));
  let best = Math.max(
      Number.isSafeInteger(savedBest) ? Math.max(0, savedBest) : 0,
      Number.isSafeInteger(initialBest) ? initialBest : 0,
    ),
    persistedBest = best,
    startingBest = best,
    recordCelebrated = false,
    sound = read('switchyard-sound', 'on') !== 'off',
    music = read('switchyard-music', 'on') !== 'off';
  let garage = initialGarage ?? readGarage(),
    earned = 0,
    wreckCount = 0;
  let run = createRun(1),
    mode = 'ready',
    last = 0,
    now = 0,
    record = false,
    toastUntil = 0,
    overAt = 0,
    crashStarted = 0,
    nextSeed = 1,
    feedback = '',
    nextUpdate = 0,
    raf = 0,
    disposed = false,
    slowUntil = 0,
    warned = -1,
    explainedDual = false,
    recordStarted = -1,
    replay = null,
    completedReplay = null,
    completedRunId = null;
  let fixedTicks = 0,
    accumulator = 0,
    runId = null,
    ranked = false,
    recovered = false,
    checkpointFailed = false,
    lastCheckpoint = 0,
    training = false,
    paceTesting = false,
    practicePreviousCheat = false;
  const saved = checkpoint?.load();
  if (saved) {
    run = saved.run;
    fixedTicks = saved.trace.ticks;
    runId = saved.id;
    ranked = Boolean(saved.ranked);
    recovered = true;
    mode = 'paused';
    replay = createFixedRecorder(run.seed, saved.trace);
    best = Math.max(best, ranked ? distanceMeters(run) : 0);
    startingBest = best;
    recordCelebrated = true;
  }
  run.trainModel = saved?.trainModel ?? garage.selected;
  const renderer = rendererFactory(canvas),
    audio = soundFactory(sound, music);
  audio.setMode(mode, document.hidden);
  const cue = (k, detail) => audio.play(k, detail);
  function publish() {
    if (disposed) return;
    const part = sectionForRun(run, run.target),
      side = run.selection;
    const kind = timedBranch(part, side) ? 'timed' : part.hazard === side ? 'blocked' : 'clear';
    const nextSide =
      (side < 0 ? 'LEFT' : 'RIGHT') +
      (kind === 'timed'
        ? ' · TIMED +4'
        : kind === 'blocked'
          ? ' · ONCOMING'
          : part.cargo === side
            ? ' · CARGO +2'
            : ' · CLEAR');
    const p = pace(run.speed);
    if (best !== persistedBest) {
      write(bestStorageKey, best);
      persistedBest = best;
    }
    onChange({
      mode,
      invincible: run.invincible,
      completedReplay,
      completedRunId,
      points: run.score,
      distance: distanceMeters(run),
      garage,
      earned,
      wreckCount,
      practice:
        training || paceTesting || (cloudGarage && !ranked && !run.invincible && mode !== 'ready'),
      paceTest: paceTesting,
      dualCrossing: Boolean(part.dual),
      tutorial: training ? tutorialGuide(run) : null,
      recovered,
      checkpointFailed,
      bestDistance: best,
      stage: run.stage + 1,
      stageName: STAGES[run.stage % STAGES.length],
      pace: p.label,
      progress: paceTesting
        ? (100 * (run.speed - START_SPEED)) / (TRIAL_SPEED_LIMIT - START_SPEED)
        : p.progress,
      nextSide,
      kind,
      sound,
      music,
      feedback,
      record,
      celebration: recordStarted >= 0,
      reason: run.reason,
      risky: run.risky,
    });
  }
  function show(next) {
    mode = next;
    audio.setMode(mode, document.hidden);
    publish();
  }
  function toast(text) {
    feedback = text;
    toastUntil = now + 1.35;
  }
  function finishRecord() {
    if (recordStarted < 0) return;
    recordStarted = -1;
    audio.setMode(mode, document.hidden);
  }
  function start(kind = 'normal') {
    if (mode === 'running' || mode === 'paused' || mode === 'crashing') return;
    const special = kind !== 'normal';
    const previousSpecial = training || paceTesting;
    const invincible = special ? false : previousSpecial ? practicePreviousCheat : run.invincible;
    if (!special && cloudGarage && !invincible && canStart && !canStart()) return;
    finishRecord();
    audio.unlock();
    if (special && !previousSpecial) practicePreviousCheat = run.invincible;
    training = kind === 'tutorial';
    paceTesting = kind === 'pace';
    const ticket = cloudGarage && !invincible && !special ? takeTicket?.() : null;
    ranked = Boolean(ticket);
    runId = cloudGarage && !invincible && !special ? (ticket?.id ?? crypto.randomUUID()) : null;
    run = createRun(
      training
        ? TUTORIAL_SEED
        : paceTesting
          ? crypto.getRandomValues(new Uint32Array(1))[0]
          : (ticket?.seed ??
            (cloudGarage ? crypto.getRandomValues(new Uint32Array(1))[0] : nextSeed++)),
      { invincible, trialRoute: paceTesting },
    );
    accumulator = 0;
    fixedTicks = 0;
    recovered = false;
    checkpointFailed = false;
    lastCheckpoint = 0;
    run.trainModel = garage.selected;
    earned = 0;
    wreckCount = 0;
    replay = special
      ? null
      : cloudGarage && !run.invincible
        ? createFixedRecorder(run.seed)
        : createReplayRecorder(run.seed, run.invincible);
    completedReplay = null;
    completedRunId = null;
    renderer.reset();
    crashStarted = 0;
    record = false;
    startingBest = best;
    recordCelebrated = false;
    slowUntil = 0;
    warned = -1;
    explainedDual = false;
    toastUntil = 0;
    feedback = '';
    last = performance.now();
    show('running');
    saveCheckpoint();
    cue('switch');
  }
  function saveCheckpoint() {
    if (!checkpoint || !runId || !replay || run.dead) return;
    const trace = replay.checkpoint();
    if (trace) {
      checkpointFailed = !checkpoint.save({ id: runId, ranked, trace, trainModel: run.trainModel });
    } else {
      checkpointFailed = true;
      checkpoint.clear(runId);
    }
    lastCheckpoint = now;
  }
  function settleRun(retired = false) {
    if (!replay) return;
    completedReplay = !cloudGarage || ranked ? replay.complete(run, retired) : null;
    replay = null;
    earned = run.invincible || (cloudGarage && !ranked) ? 0 : run.score;
    if (!cloudGarage) garage = saveGarage(earnPoints(garage, run.score, run.invincible));
    // Persist the proof at impact or retirement, before rendering any
    // celebration/results UI. Starting a new run cannot delete the outbox.
    if (completedReplay && cloudGarage) {
      try {
        completedRunId = onCompleted(completedReplay, runId);
      } catch {
        completedRunId = null;
      }
    }
    if (runId) checkpoint?.clear(runId);
    runId = null;
  }
  function menu() {
    if (mode === 'paused') settleRun(true);
    finishRecord();
    run = createRun(nextSeed, {
      invincible: training || paceTesting ? practicePreviousCheat : run.invincible,
    });
    training = false;
    paceTesting = false;
    recovered = false;
    ranked = false;
    run.trainModel = garage.selected;
    earned = 0;
    wreckCount = 0;
    replay = null;
    completedReplay = null;
    completedRunId = null;
    renderer.reset();
    crashStarted = 0;
    record = false;
    feedback = '';
    toastUntil = 0;
    show('ready');
  }
  function enterCheat(code) {
    if (mode !== 'ready') return 'Cheat codes can only be entered on the main menu.';
    const value = CHEAT_CODES.get(String(code).trim().toUpperCase());
    if (value === undefined) return 'Invalid cheat code.';
    run.invincible = value;
    menu();
    return value
      ? 'Invincible mode enabled. Psychedelic wrecks active; ranking and shop rewards disabled.'
      : 'Normal mode restored.';
  }
  function setGarage(next, verifiedBest = 0) {
    if (!next) return;
    garage = next;
    if (Number.isSafeInteger(verifiedBest) && verifiedBest > best) {
      best = verifiedBest;
      startingBest = Math.max(startingBest, verifiedBest);
    }
    if (mode === 'ready') run.trainModel = garage.selected;
    publish();
  }
  function purchaseTrain(id) {
    if (mode !== 'ready') return 'Open the shop from the main menu.';
    const result = chooseTrain(garage, id);
    garage = saveGarage(result.garage);
    run.trainModel = garage.selected;
    publish();
    return result.message;
  }
  function action() {
    audio.unlock();
    if (mode === 'ready') start();
    else if (mode === 'running') {
      if (choose(run)) replay?.add(0);
      publish();
    } else if (mode === 'over' && now - overAt > 0.28)
      start(training ? 'tutorial' : paceTesting ? 'pace' : 'normal');
  }
  function selectTrack(side) {
    if (mode === 'running' && (side === -1 || side === 1) && run.selection !== side) action();
  }
  function pause() {
    if (mode === 'running') {
      finishRecord();
      feedback = '';
      saveCheckpoint();
      show('paused');
    } else if (mode === 'paused') {
      audio.unlock();
      recovered = false;
      last = performance.now();
      show('running');
    }
  }
  function toggleSound() {
    sound = !sound;
    write('switchyard-sound', sound ? 'on' : 'off');
    audio.setEnabled(sound);
    if (sound) {
      audio.unlock();
      cue('switch');
    }
    publish();
  }
  function toggleMusic() {
    music = !music;
    write('switchyard-music', music ? 'on' : 'off');
    audio.setMusicEnabled(music);
    if (music) audio.unlock();
    publish();
  }
  function burst(count, type) {
    renderer.burst(trainX(run), run.d, count, type, now);
  }
  function updateDistanceBest() {
    if (training || paceTesting || run.invincible || (cloudGarage && !ranked)) return;
    const distance = distanceMeters(run);
    if (distance > best) {
      best = distance;
      record = true;
    }
  }
  function processEvents() {
    for (const e of run.events) {
      if (e.type === 'switch') cue('switch');
      if (e.type === 'clear') {
        burst(e.timed ? 20 : 10, e.bonus ? 'cargo' : 'clear');
        // Celebrate at a safe junction, not in the middle of an incoming-train collision.
        if (
          !training &&
          !paceTesting &&
          !run.invincible &&
          best > startingBest &&
          !recordCelebrated &&
          !run.dead
        ) {
          recordCelebrated = true;
          recordStarted = performance.now() / 1000;
          feedback = '';
          toastUntil = 0;
          slowUntil = 0;
          audio.setMode('celebrating', document.hidden);
          cue('celebrate');
        } else if (e.near) {
          toast('+3 pts · CLOSE SWITCH');
          cue('risk');
          const next = sectionForRun(run, run.target);
          if (run.target * LENGTH + next.fork - run.d > run.speed * 1.5) slowUntil = now + 0.45;
        } else if (e.timed) {
          toast('+4 pts · TIMED CROSSING');
          cue('risk');
        } else if (e.bonus) {
          toast('+3 pts · BONUS CARGO');
          cue('clear');
        } else cue('clear');
      }
      if (e.type === 'stage' && recordStarted < 0) {
        toast('STAGE ' + (e.level + 1) + ' · ' + e.name.toUpperCase());
        burst(22, 'cargo');
        cue('stage');
      }
      if (e.type === 'ghostCrash') {
        wreckCount++;
        toast('WRECKED · KEEP GOING');
        renderer.burst(e.contact.impactX, e.contact.impactZ, 24, 'crash', now);
        cue('crash', { speed: run.speed, reason: e.reason });
      }
      if (e.type === 'crash') {
        finishRecord();
        crashStarted = performance.now() / 1000;
        overAt = crashStarted + CRASH_DURATION;
        feedback = '';
        toastUntil = 0;
        cue('crash', { speed: run.speed, reason: e.reason });
        mode = 'crashing';
        settleRun();
        audio.setMode(mode, document.hidden);
      }
    }
    run.events.length = 0;
    publish();
  }
  function frame(ms) {
    if (disposed) return;
    now = ms / 1000;
    const dt = last ? clamp((ms - last) / 1000, 0, 0.07) : 0;
    last = ms;
    if (recordStarted >= 0 && performance.now() / 1000 - recordStarted >= RECORD_DURATION) {
      finishRecord();
      publish();
    }
    let actualSpeed = run.speed * (now < slowUntil ? 0.65 : 1);
    if (mode === 'running') {
      if (training) {
        const delta = tutorialDelta(run, dt);
        actualSpeed = dt > 0 ? run.speed * (delta / dt) : 0;
        if (delta > 0) step(run, delta);
        if (run.events.length) processEvents();
        if (mode === 'running' && run.cleared >= TUTORIAL_JUNCTIONS) {
          finishRecord();
          feedback = '';
          toastUntil = 0;
          show('tutorial-complete');
        }
      } else if (paceTesting || (cloudGarage && !run.invincible)) {
        const celebrating = recordStarted >= 0;
        const factor = celebrating ? Math.min(0.22, 1.65 / run.speed) : now < slowUntil ? 0.65 : 1;
        actualSpeed = run.speed * factor;
        accumulator += dt * factor;
        while (accumulator >= FIXED_DT && mode === 'running') {
          let probe = null;
          if (celebrating) {
            const next = sectionForRun(run, run.target);
            if (
              run.target * LENGTH + next.fork - run.d <
              Math.max(6, run.speed * 1.2) + run.speed * FIXED_DT
            ) {
              accumulator = 0;
              break;
            }
            probe = {
              ...run,
              locks: { ...run.locks },
              lateLocks: { ...run.lateLocks },
              events: [...run.events],
            };
            step(probe, FIXED_DT);
            if (
              probe.dead ||
              probe.lastLock !== run.lastLock ||
              probe.lastPass !== run.lastPass ||
              probe.score !== run.score ||
              probe.stage !== run.stage
            ) {
              accumulator = 0;
              break;
            }
          }
          accumulator -= FIXED_DT;
          replay?.add(FIXED_DT);
          fixedTicks++;
          if (probe) Object.assign(run, probe);
          else step(run, FIXED_DT, paceTesting ? trialSpeed : undefined);
          updateDistanceBest();
          if (run.events.length) processEvents();
          if (mode === 'running' && fixedTicks >= MAX_FIXED_TICKS) {
            // End at the proof limit instead of silently losing a great run.
            finishRecord();
            run.reason = 'Run time limit reached';
            settleRun(true);
            overAt = now;
            show('over');
          }
        }
        if (mode === 'running' && now - lastCheckpoint >= 2) saveCheckpoint();
      } else if (recordStarted >= 0)
        actualSpeed = celebrationStep(run, dt, (delta) => replay?.add(delta));
      else {
        const delta = dt * (now < slowUntil ? 0.65 : 1);
        if (delta > 0) replay?.add(delta);
        step(run, delta);
      }
      const p = sectionForRun(run, run.target);
      if (paceTesting && p.dual && !explainedDual) {
        explainedDual = true;
        toast('BOTH TRACKS TIMED · READ THE NEEDLES');
      }
      if (
        recordStarted < 0 &&
        p.hazard &&
        p.index !== warned &&
        p.index * LENGTH + p.fork - run.d < Math.max(15, run.speed * 1.5)
      ) {
        warned = p.index;
        cue('horn', { pan: p.hazard * 0.6 });
      }
      updateDistanceBest();
      if (run.events.length) processEvents();
      if (now >= nextUpdate) {
        publish();
        nextUpdate = now + 0.16;
      }
    }
    if (mode === 'crashing' && performance.now() / 1000 >= overAt) {
      overAt = now;
      show('over');
    }
    if (toastUntil && now > toastUntil) {
      feedback = '';
      toastUntil = 0;
      publish();
    }
    // Pass-by layer follows the nearest opposing locomotive; no simulation changes.
    let nearest = Infinity,
      pan = 0;
    if (mode === 'running') {
      const base = Math.floor(run.d / LENGTH);
      for (let i = Math.max(0, base - 1); i <= base + 2; i++) {
        const part = sectionForRun(run, i),
          other = opponent(run, part);
        if (!other) continue;
        const gap = Math.abs(other.d - run.d);
        if (gap < nearest) {
          nearest = gap;
          pan = part.hazard * 0.75;
        }
      }
    }
    audio.update(
      training
        ? actualSpeed
        : recordStarted >= 0
          ? Math.min(actualSpeed, 1.65)
          : run.speed * (now < slowUntil ? 0.65 : 1),
      recordStarted >= 0 ? Infinity : nearest,
      pan,
    );
    renderer.draw(
      run,
      mode,
      now,
      mode === 'paused' ? 0 : dt,
      mode === 'crashing'
        ? Math.max(0, performance.now() / 1000 - crashStarted)
        : mode === 'over'
          ? CRASH_DURATION
          : 0,
      recordStarted >= 0 ? Math.max(0, performance.now() / 1000 - recordStarted) : -1,
    );
    raf = requestAnimationFrame(frame);
  }
  function keydown(e) {
    if (e.repeat) return;
    if (e.target?.closest?.('input, textarea, select, [contenteditable], .menu-cheats')) return;
    if (e.target?.closest?.('.leaderboard-panel, .profile-panel, .settings-panel')) return;
    if (mode === 'ready' && document.querySelector?.('[data-menu-subview=true]')) return;
    // Let focused buttons handle their native activation without a second game action.
    if (e.target?.closest?.('button') && (e.code === 'Space' || e.code === 'Enter')) return;
    if (['Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
      if (mode === 'paused') {
        pause();
        return;
      }
      if (mode === 'ready' && e.code !== 'Space') start();
      if (mode === 'running' && e.code !== 'Space') {
        const wanted = e.code === 'ArrowLeft' ? -1 : 1;
        selectTrack(wanted);
      } else action();
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      e.preventDefault();
      pause();
    }
  }
  function visibility() {
    if (document.hidden && mode === 'running') pause();
    audio.setMode(mode, document.hidden);
  }
  if (checkpoint) globalThis.addEventListener?.('pagehide', saveCheckpoint);
  document.addEventListener('keydown', keydown);
  document.addEventListener('visibilitychange', visibility);
  publish();
  raf = requestAnimationFrame(frame);
  return {
    start,
    startTutorial: () => start('tutorial'),
    startPaceTest: () => start('pace'),
    menu,
    action,
    selectTrack,
    pause,
    toggleSound,
    toggleMusic,
    enterCheat,
    purchaseTrain,
    setGarage,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      if (checkpoint) globalThis.removeEventListener?.('pagehide', saveCheckpoint);
      document.removeEventListener('keydown', keydown);
      document.removeEventListener('visibilitychange', visibility);
      renderer.dispose();
      audio.dispose();
    },
  };
}
