import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameController } from '../src/controller.mjs';

function setup(t, { savedBest = '0', hidden = false, controllerOptions = {} } = {}) {
  const originals = new Map();
  const replaceGlobal = (name, value) => {
    originals.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, {
      configurable: true,
      writable: true,
      value,
    });
  };

  const listeners = new Map();
  const frames = new Map();
  const storage = new Map([['switchyard-distance-best-v1', savedBest]]);
  const snapshots = [];
  const audioModes = [];
  let clock = 1000;
  let nextFrame = 0;
  let rendererDisposed = 0;
  let audioDisposed = 0;

  const document = {
    hidden,
    addEventListener(type, listener) {
      listeners.set(type, listener);
    },
    removeEventListener(type, listener) {
      if (listeners.get(type) === listener) listeners.delete(type);
    },
  };

  replaceGlobal('document', document);
  replaceGlobal('localStorage', {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  });
  replaceGlobal('performance', { now: () => clock });
  replaceGlobal('requestAnimationFrame', (callback) => {
    frames.set(++nextFrame, callback);
    return nextFrame;
  });
  replaceGlobal('cancelAnimationFrame', (id) => frames.delete(id));

  const controller = createGameController({}, (state) => snapshots.push(state), {
    rendererFactory: () => ({
      reset() {},
      burst() {},
      draw() {},
      dispose() {
        rendererDisposed++;
      },
    }),
    ...controllerOptions,
    soundFactory: () => ({
      unlock() {},
      play() {},
      update() {},
      setEnabled() {},
      setMusicEnabled() {},
      setMode(mode, isHidden) {
        audioModes.push({ mode, hidden: isHidden });
      },
      dispose() {
        audioDisposed++;
      },
    }),
  });

  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    controller.dispose();
    disposed = true;
  };

  t.after(() => {
    dispose();
    for (const [name, descriptor] of originals) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  });

  return {
    controller,
    document,
    audioModes,
    snapshots,
    storage,
    listeners,
    frames,
    dispose,
    get state() {
      return snapshots.at(-1);
    },
    get disposalCounts() {
      return { renderer: rendererDisposed, audio: audioDisposed };
    },
    key(code, { button = null, repeat = false } = {}) {
      let prevented = false;
      listeners.get('keydown')({
        code,
        repeat,
        target: { closest: (selector) => (selector === 'button' ? button : null) },
        preventDefault() {
          prevented = true;
        },
      });
      return prevented;
    },
    tick(milliseconds = 16) {
      clock += milliseconds;
      const [id, callback] = frames.entries().next().value;
      frames.delete(id);
      callback(clock);
    },
    changeVisibility(isHidden) {
      document.hidden = isHidden;
      listeners.get('visibilitychange')();
    },
  };
}

test('focused settings buttons retain arrow steering and pause shortcuts', (t) => {
  const game = setup(t);
  game.controller.start();

  for (const button of [{ id: 'sound' }, { id: 'music' }, { className: 'camera-button' }]) {
    assert.equal(game.key('ArrowRight', { button }), true);
    assert.match(game.state.nextSide, /^RIGHT/);
    game.key('ArrowLeft', { button });
    assert.match(game.state.nextSide, /^LEFT/);
    game.key('Escape', { button });
    assert.equal(game.state.mode, 'paused');
    game.key('KeyP', { button });
    assert.equal(game.state.mode, 'running');
  }
});

test('Space and Enter on a focused button preserve native button activation', (t) => {
  const game = setup(t);
  game.controller.start();
  const before = game.state;

  for (const code of ['Space', 'Enter']) {
    assert.equal(game.key(code, { button: { id: 'sound' } }), false);
    assert.equal(game.state, before);
  }

  assert.equal(game.key('Space'), true);
  assert.match(game.state.nextSide, /^RIGHT/);
});

test('an arrow key from the title starts the run on the requested side', (t) => {
  const game = setup(t);
  game.key('ArrowRight', { button: { className: 'menu-play' } });
  assert.equal(game.state.mode, 'running');
  assert.match(game.state.nextSide, /^RIGHT/);

  game.controller.menu();
  game.key('ArrowLeft', { button: { className: 'menu-play' } });
  assert.equal(game.state.mode, 'running');
  assert.match(game.state.nextSide, /^LEFT/);
});

test('invalid stored records cannot prevent future personal bests', (t) => {
  const game = setup(t, { savedBest: 'Infinity' });
  assert.equal(game.state.bestDistance, 0);
  game.key('ArrowRight');
  for (let frame = 0; frame < 200 && game.state.points === 0; frame++) game.tick(50);
  assert(game.state.bestDistance > 1);
  assert.equal(game.state.bestDistance, game.state.distance);
  assert.equal(game.state.celebration, true);
});

test('initial audio respects hidden documents and hidden gameplay pauses', (t) => {
  const game = setup(t, { hidden: true });
  assert.deepEqual(game.audioModes[0], { mode: 'ready', hidden: true });
  game.changeVisibility(false);
  game.controller.start();
  game.changeVisibility(true);
  assert.equal(game.state.mode, 'paused');
  assert.deepEqual(game.audioModes.at(-1), { mode: 'paused', hidden: true });
});

test('controller cleanup removes listeners, animation frames, and owned resources', (t) => {
  const game = setup(t);
  assert.equal(game.listeners.size, 2);
  assert.equal(game.frames.size, 1);
  game.dispose();
  game.controller.dispose();
  assert.equal(game.listeners.size, 0);
  assert.equal(game.frames.size, 0);
  assert.deepEqual(game.disposalCounts, { renderer: 1, audio: 1 });
});

test('ghost cheat is menu-only and never saves a record or triggers a celebration', (t) => {
  const game = setup(t, { savedBest: '1' });
  assert.equal(game.state.invincible, false);
  assert.equal(game.controller.enterCheat('wrong'), 'Invalid cheat code.');
  assert.equal(game.state.invincible, false);
  assert.match(game.controller.enterCheat(' ghosttrain '), /enabled/);
  assert.equal(game.state.invincible, true);
  game.controller.start();
  assert.match(game.controller.enterCheat('NORMAL'), /main menu/);
  assert.equal(game.state.invincible, true);
  // Keep the default unsafe left branch and exceed the stored best.
  for (let frame = 0; frame < 600 && game.state.points <= 1; frame++) game.tick(50);
  assert.equal(game.state.mode, 'running');
  assert(game.state.points > 1);
  assert.equal(game.state.bestDistance, 1);
  assert.equal(game.storage.get('switchyard-distance-best-v1'), '1');
  assert.equal(game.state.record, false);
  assert.equal(game.state.celebration, false);
  assert(game.state.wreckCount > 0);
  assert.equal(game.state.garage.balance, 0);
  game.controller.pause();
  assert.equal(game.state.mode, 'paused');
  game.controller.menu();
  assert.equal(game.state.invincible, true);
  assert.match(game.controller.enterCheat('NORMAL'), /restored/);
  assert.equal(game.state.invincible, false);
  game.controller.start();
  for (let frame = 0; frame < 200 && game.state.mode === 'running'; frame++) game.tick(50);
  assert.equal(game.state.mode, 'crashing');
  assert(game.state.bestDistance > 1);
  assert.equal(game.state.points, 0);
});

test('completed normal runs expose a replay that reproduces the score', async (t) => {
  const { verifyReplay } = await import('../src/replay.mjs');
  const game = setup(t);
  game.key('ArrowRight');
  for (let frame = 0; frame < 2000 && game.state.mode !== 'over'; frame++) {
    if (game.state.points > 0 && game.state.kind === 'clear' && game.state.mode === 'running')
      game.controller.action();
    game.tick(50);
  }
  assert.equal(game.state.mode, 'over');
  assert(game.state.points > 0);
  assert.equal(game.state.earned, game.state.points);
  assert.equal(game.state.garage.balance, game.state.points);
  const balance = game.state.garage.balance;
  game.tick(1000);
  assert.equal(game.state.garage.balance, balance);
  assert.deepEqual(verifyReplay(game.state.completedReplay), {
    score: game.state.points,
    stage: game.state.stage,
    distance: game.state.distance,
  });
  game.controller.menu();
  assert.equal(game.state.completedReplay, null);
});

test('forward distance increases before points are earned and freezes while paused', (t) => {
  const game = setup(t);
  game.controller.start();
  for (let frame = 0; frame < 10; frame++) game.tick(50);
  assert(game.state.distance > 0);
  assert.equal(game.state.points, 0);
  game.controller.pause();
  const distance = game.state.distance;
  for (let frame = 0; frame < 10; frame++) game.tick(50);
  assert.equal(game.state.distance, distance);
  assert.equal(game.state.bestDistance, distance);
  game.controller.menu();
  assert.equal(game.state.distance, 0);
  assert.equal(game.state.bestDistance, distance);
  assert.equal(game.state.garage.balance, 0);
});

test('ranked controller restores a paused trace and settles with the original ticket ID', async (t) => {
  const { createFixedRecorder, FIXED_DT, restoreFixedTrace, verifyReplay } =
    await import('../src/replay.mjs');
  const { createRun, choose, step, distanceMeters } = await import('../src/simulation.mjs');
  const original = createRun(1),
    recorder = createFixedRecorder(1);
  choose(original);
  recorder.add(0);
  for (let i = 0; i < 75; i++) {
    step(original, FIXED_DT);
    recorder.add(FIXED_DT);
    original.events.length = 0;
  }
  assert(!original.dead);
  const trace = recorder.checkpoint();
  const id = crypto.randomUUID();
  let saved = { id, ranked: true, trace, trainModel: 'golden', run: restoreFixedTrace(trace) };
  let proof, submittedId;
  const game = setup(t, {
    controllerOptions: {
      cloudGarage: true,
      checkpoint: {
        load: () => saved,
        save: (value) => {
          saved = value;
          return true;
        },
        clear: () => {
          saved = null;
        },
      },
      onCompleted: (value, runId) => {
        proof = value;
        submittedId = runId;
        return runId;
      },
    },
  });
  assert.equal(game.state.mode, 'paused');
  assert.equal(game.state.recovered, true);
  assert.equal(game.state.distance, distanceMeters(original));
  game.controller.pause();
  for (let i = 0; i < 12; i++) game.tick(16);
  game.controller.pause();
  assert.equal(game.state.mode, 'paused');
  game.controller.menu();
  assert.equal(submittedId, id);
  assert.equal(proof.version, 4);
  assert.equal(proof.retired, true);
  assert(verifyReplay(proof));
  assert.equal(saved, null);
});

test('a cloud practice run cannot credit an online result or overwrite the best', (t) => {
  let completed = false;
  const game = setup(t, {
    controllerOptions: {
      cloudGarage: true,
      takeTicket: () => null,
      onCompleted: () => {
        completed = true;
      },
    },
  });
  game.controller.start();
  assert.equal(game.state.practice, true);
  for (let i = 0; i < 100; i++) game.tick(16);
  game.controller.pause();
  game.controller.menu();
  assert.equal(completed, false);
  assert.equal(game.state.bestDistance, 0);
});

test('guided practice waits for decisions, then finishes all four lessons without ranked progress', (t) => {
  let issued = 0;
  let completed = 0;
  let checkpointWrites = 0;
  const game = setup(t, {
    controllerOptions: {
      cloudGarage: true,
      takeTicket: () => {
        issued++;
        return null;
      },
      canStart: () => false,
      onCompleted: () => {
        completed++;
      },
      checkpoint: {
        load: () => null,
        save: () => {
          checkpointWrites++;
          return true;
        },
        clear() {},
      },
    },
  });
  game.controller.startTutorial();
  assert.equal(game.state.mode, 'running');
  assert.equal(game.state.tutorial.lesson, 1);
  assert.equal(game.state.tutorial.side, 1);
  assert.equal(game.state.practice, true);
  for (let i = 0; i < 250; i++) game.tick(50);
  assert.equal(game.state.mode, 'running');
  const stopped = game.state.distance;
  for (let i = 0; i < 100; i++) game.tick(50);
  assert.equal(game.state.distance, stopped);
  assert.equal(game.state.tutorial.lesson, 1);
  const lessons = new Set();
  for (let i = 0; i < 2000 && game.state.mode === 'running'; i++) {
    const { lesson, side, selected } = game.state.tutorial;
    lessons.add(lesson);
    if (side && !selected) game.controller.selectTrack(side);
    game.tick(50);
  }
  assert.deepEqual([...lessons], [1, 2, 3, 4]);
  assert.equal(game.state.mode, 'tutorial-complete');
  assert.equal(game.state.points, 9);
  assert.equal(game.state.risky, 1);
  assert.equal(game.state.bestDistance, 0);
  assert.equal(game.state.garage.balance, 0);
  assert.equal(game.state.completedRunId, null);
  assert.equal(game.state.completedReplay, null);
  assert.equal(issued, 0);
  assert.equal(completed, 0);
  assert.equal(checkpointWrites, 0);
  game.controller.menu();
  assert.equal(game.state.mode, 'ready');
  assert.equal(game.state.tutorial, null);
  assert.equal(game.state.practice, false);
});

test('practice can be repeated and exited without changing local wallet or cheat preference', (t) => {
  const game = setup(t, { savedBest: '1200' });
  game.controller.enterCheat('GHOSTTRAIN');
  game.controller.startTutorial();
  assert.equal(game.state.invincible, false);
  game.controller.selectTrack(1);
  for (let i = 0; i < 110; i++) game.tick(50);
  game.controller.pause();
  game.controller.menu();
  assert.equal(game.state.invincible, true);
  assert.equal(game.state.bestDistance, 1200);
  assert.equal(game.state.garage.balance, 0);
  game.controller.startTutorial();
  assert.equal(game.state.tutorial.lesson, 1);
  assert.equal(game.state.invincible, false);
});

test('pace trial never uses a ticket or saves progress, and retries keep the trial rules', (t) => {
  let tickets = 0;
  let submissions = 0;
  let checkpoints = 0;
  const game = setup(t, {
    controllerOptions: {
      cloudGarage: true,
      takeTicket: () => {
        tickets++;
        return { id: crypto.randomUUID(), seed: 1 };
      },
      onCompleted: () => submissions++,
      checkpoint: {
        load: () => null,
        save: () => {
          checkpoints++;
          return true;
        },
        clear() {},
      },
    },
  });
  game.controller.startPaceTest();
  assert.equal(game.state.paceTest, true);
  assert.equal(game.state.practice, true);
  assert.equal(game.state.tutorial, null);
  // Steer down the safe branch for the first half minute.
  for (let frame = 0; frame < 750; frame++) {
    if (game.state.kind === 'blocked' || game.state.kind === 'timed') game.controller.action();
    game.tick(50);
  }
  assert.equal(game.state.mode, 'running');
  assert.equal(game.state.stage, 2);
  assert(game.state.points > 0);
  assert.equal(game.state.bestDistance, 0);
  assert.equal(game.state.celebration, false);
  game.controller.pause();
  game.controller.menu();
  assert.equal(game.state.paceTest, false);
  assert.equal(game.state.garage.balance, 0);
  assert.equal(tickets, 0);
  assert.equal(submissions, 0);
  assert.equal(checkpoints, 0);
  game.controller.startPaceTest();
  for (let i = 0; i < 150; i++) game.tick(50);
  assert.equal(game.state.mode, 'over');
  assert.equal(game.state.paceTest, true);
  assert.equal(game.state.completedReplay, null);
  game.controller.action();
  assert.equal(game.state.mode, 'running');
  assert.equal(game.state.paceTest, true);
  game.controller.pause();
  game.controller.menu();
  game.controller.start();
  assert.equal(game.state.paceTest, false);
  assert.equal(game.state.practice, false);
  assert.equal(tickets, 1);
  assert(checkpoints > 0);
});

test('local pace trial remains unranked and restores a selected cheat on exit', (t) => {
  const game = setup(t, { savedBest: '10' });
  game.controller.enterCheat('GHOSTTRAIN');
  game.controller.startPaceTest();
  assert.equal(game.state.invincible, false);
  game.controller.selectTrack(1);
  for (let i = 0; i < 140; i++) game.tick(50);
  assert(game.state.points > 0);
  assert.equal(game.state.bestDistance, 10);
  assert.equal(game.state.completedReplay, null);
  game.controller.pause();
  game.controller.menu();
  assert.equal(game.state.invincible, true);
  assert.equal(game.state.garage.balance, 0);
  assert.equal(game.state.bestDistance, 10);
});
