import {
  LENGTH,
  STAGES,
  pace,
  section,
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
import { createReplayRecorder } from './replay.mjs';
import { readGarage, saveGarage, earnPoints, chooseTrain } from './shop.mjs';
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
  } = {},
) {
  const savedBest = Number(read('switchyard-distance-best-v1', 0));
  let best = Number.isSafeInteger(savedBest) ? Math.max(0, savedBest) : 0,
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
    recordStarted = -1,
    replay = null,
    completedReplay = null,
    completedRunId = null;
  run.trainModel = garage.selected;
  const renderer = rendererFactory(canvas),
    audio = soundFactory(sound, music);
  audio.setMode(mode, document.hidden);
  const cue = (k, detail) => audio.play(k, detail);
  function publish() {
    if (disposed) return;
    const part = section(run.seed, run.target),
      side = run.selection;
    const kind = part.risk === side ? 'timed' : part.hazard === side ? 'blocked' : 'clear';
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
      write('switchyard-distance-best-v1', best);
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
      bestDistance: best,
      stage: run.stage + 1,
      stageName: STAGES[run.stage % STAGES.length],
      pace: p.label,
      progress: p.progress,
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
  function start() {
    finishRecord();
    audio.unlock();
    run = createRun(nextSeed++, { invincible: run.invincible });
    run.trainModel = garage.selected;
    earned = 0;
    wreckCount = 0;
    replay = createReplayRecorder(run.seed, run.invincible);
    completedReplay = null;
    completedRunId = null;
    renderer.reset();
    crashStarted = 0;
    record = false;
    startingBest = best;
    recordCelebrated = false;
    slowUntil = 0;
    warned = -1;
    toastUntil = 0;
    feedback = '';
    last = performance.now();
    show('running');
    cue('switch');
  }
  function settleRun(retired = false) {
    if (!replay) return;
    completedReplay = replay.complete(run, retired);
    replay = null;
    earned = run.invincible ? 0 : run.score;
    if (!cloudGarage) garage = saveGarage(earnPoints(garage, run.score, run.invincible));
    // Persist the proof at impact or retirement, before rendering any
    // celebration/results UI. Starting a new run cannot delete the outbox.
    if (completedReplay && cloudGarage) {
      try {
        completedRunId = onCompleted(completedReplay);
      } catch {
        completedRunId = null;
      }
    }
  }
  function menu() {
    if (mode === 'paused') settleRun(true);
    finishRecord();
    run = createRun(nextSeed, { invincible: run.invincible });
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
    } else if (mode === 'over' && now - overAt > 0.28) start();
  }
  function selectTrack(side) {
    if (mode === 'running' && (side === -1 || side === 1) && run.selection !== side) action();
  }
  function pause() {
    if (mode === 'running') {
      finishRecord();
      feedback = '';
      show('paused');
    } else if (mode === 'paused') {
      audio.unlock();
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
    if (run.invincible) return;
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
        if (!run.invincible && best > startingBest && !recordCelebrated && !run.dead) {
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
          const next = section(run.seed, run.target);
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
      if (recordStarted >= 0) actualSpeed = celebrationStep(run, dt, (delta) => replay?.add(delta));
      else {
        const delta = dt * (now < slowUntil ? 0.65 : 1);
        if (delta > 0) replay?.add(delta);
        step(run, delta);
      }
      const p = section(run.seed, run.target);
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
        const part = section(run.seed, i),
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
      recordStarted >= 0 ? Math.min(actualSpeed, 1.65) : run.speed * (now < slowUntil ? 0.65 : 1),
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
  document.addEventListener('keydown', keydown);
  document.addEventListener('visibilitychange', visibility);
  publish();
  raf = requestAnimationFrame(frame);
  return {
    start,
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
      document.removeEventListener('keydown', keydown);
      document.removeEventListener('visibilitychange', visibility);
      renderer.dispose();
      audio.dispose();
    },
  };
}
