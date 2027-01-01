import { test, expect } from '@playwright/test';
test('3D game runs in desktop Chromium and controls respond', async ({ page }) => {
  test.setTimeout(90000);
  // SwiftShader is CPU-only; keep desktop coverage at a modest render size.
  await page.setViewportSize({ width: 800, height: 480 });
  const errors = [];
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await page.goto('/');
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', '3D');
  await expect(page.locator('.world-canvas')).toBeVisible();
  await page.screenshot({ path: 'test-results/desktop-menu.png' });
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#game')).toHaveAttribute('data-next-side', /^RIGHT/);
  await expect(page.getByText('NEXT SWITCH', { exact: true })).toHaveCount(0);
  await expect(page.locator('.tutorial, .risk-hint, .switch-button small')).toHaveCount(0);
  await page.getByRole('button', { name: 'Camera: dynamic. Change camera mode' }).click();
  await expect(
    page.getByRole('button', { name: 'Camera: cinematic. Change camera mode' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Camera: cinematic. Change camera mode' }).click();
  await expect(
    page.getByRole('button', { name: 'Camera: steady. Change camera mode' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Camera: steady. Change camera mode' }).click();
  await page.screenshot({ path: 'test-results/desktop-play.png' });
  await page.getByRole('button', { name: 'Pause game' }).click();
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await expect(page.locator('#game')).toHaveClass('running');
  // The first junction is always right-safe. Let the train clear it.
  await expect(page.locator('.run-points strong')).not.toHaveText('0 pts', {
    timeout: 65000,
  });
  await expect(page.locator('#game')).toHaveAttribute('data-celebrating', 'yes');
  await expect(page.getByRole('status')).toContainText('NEW PERSONAL BEST');
  await page.waitForTimeout(420);
  await page.screenshot({ path: 'test-results/record-celebration.png' });
  await expect(page.locator('#game')).toHaveAttribute('data-celebrating', 'no', { timeout: 10000 });
  await expect(page.locator('#game')).toHaveClass('running');
  expect(errors).toEqual([]);
});
test('mobile touch controls and layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', '3D');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.locator('#track').click({ position: { x: 195, y: 500 } });
  await expect(page.locator('#game')).toHaveAttribute('data-next-side', /^RIGHT/);
  await page.screenshot({ path: 'test-results/mobile-play.png' });
  await expect(page.locator('.switch-button')).toHaveCount(0);
  const bounds = await page.locator('.stats').boundingBox();
  const level = await page.locator('#pace').boundingBox();
  const tools = await page.locator('.tools').boundingBox();
  expect(Math.abs(bounds.x + bounds.width / 2 - 195)).toBeLessThan(2);
  expect(level.x + level.width).toBeLessThanOrEqual(bounds.x);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(tools.x);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(844);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(844);
});
test('2D fallback when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', '2D');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.locator('#game')).toHaveClass('running');
});
test('title screen controls and small-screen layout', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  const menu = page.getByRole('region', { name: 'Start game' });
  await expect(menu).toBeVisible();
  await expect(menu.locator('.menu-game-kind, .menu-scenery-label')).toHaveCount(0);
  await expect(menu.getByText('BEST DISTANCE')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'How to play' }).click();
  await expect(page.getByRole('complementary', { name: 'Guided practice' })).toBeVisible();
  await page.getByRole('button', { name: 'Pause game' }).click();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Mute sound' }).click();
  await expect(page.getByRole('button', { name: 'Enable sound' })).toBeVisible();
  await page.getByRole('button', { name: 'Camera: dynamic. Change camera mode' }).click();
  await expect(
    page.getByRole('button', { name: 'Camera: cinematic. Change camera mode' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.screenshot({ path: 'test-results/mobile-title.png' });
  for (const button of await menu.getByRole('button').all()) {
    const rect = await button.boundingBox();
    expect(rect.y).toBeGreaterThanOrEqual(0);
    expect(rect.y + rect.height).toBeLessThanOrEqual(640);
    expect(rect.x + rect.width).toBeLessThanOrEqual(360);
  }
  await page.setViewportSize({ width: 844, height: 390 });
  await page.screenshot({ path: 'test-results/landscape-title.png' });
  for (const button of await menu.getByRole('button').all()) {
    const rect = await button.boundingBox();
    expect(rect.y).toBeGreaterThanOrEqual(0);
    expect(rect.y + rect.height).toBeLessThanOrEqual(390);
  }
});

// This checks actual WebAudio signal output rather than only the mute labels.
test('music and rail audio are audible, independently muteable and remembered', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
    const Audio = window.AudioContext || window.webkitAudioContext;
    const create = Audio.prototype.createDynamicsCompressor;
    Audio.prototype.createDynamicsCompressor = function () {
      const node = create.call(this),
        analyser = this.createAnalyser();
      analyser.fftSize = 1024;
      node.connect(analyser);
      window.__audioProbe = { context: this, analyser };
      return node;
    };
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.keyboard.press('ArrowRight');
  const peak = () =>
    page.evaluate(() => {
      const probe = window.__audioProbe;
      if (!probe || probe.context.state !== 'running') return 0;
      const samples = new Float32Array(probe.analyser.fftSize);
      probe.analyser.getFloatTimeDomainData(samples);
      return Math.max(...samples.map(Math.abs));
    });
  await expect.poll(peak, { timeout: 5000 }).toBeGreaterThan(0.004);
  async function setAudio(name) {
    await page.getByRole('button', { name: 'Pause game' }).click();
    await page.getByRole('button', { name, exact: true }).click();
    await page.getByRole('button', { name: 'Resume', exact: true }).click();
  }
  await setAudio('Mute sound');
  await expect.poll(peak, { timeout: 5000 }).toBeGreaterThan(0.002);
  await setAudio('Mute music');
  await expect.poll(peak, { timeout: 5000 }).toBeLessThan(0.001);
  await setAudio('Enable sound');
  await expect.poll(peak, { timeout: 5000 }).toBeGreaterThan(0.002);
  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('button', { name: 'Enable music' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Mute sound' })).toBeVisible();
});

test('collision plays a cinematic crash before game over and restarts cleanly', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 640, height: 480 });
  const errors = [];
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await page.addInitScript(() => {
    localStorage.setItem('switchyard-music', 'off');
    const Audio = window.AudioContext || window.webkitAudioContext;
    const create = Audio.prototype.createOscillator;
    window.__crashSweeps = 0;
    window.__crashTimes = {};
    Audio.prototype.createOscillator = function () {
      const osc = create.call(this);
      const ramp = osc.frequency.exponentialRampToValueAtTime.bind(osc.frequency);
      osc.frequency.exponentialRampToValueAtTime = (...args) => {
        window.__crashSweeps++;
        window.__crashCueAt ??= performance.now();
        return ramp(...args);
      };
      return osc;
    };
    document.addEventListener('DOMContentLoaded', () => {
      const mark = () => {
        const game = document.querySelector('#game');
        for (const state of ['crashing', 'over'])
          if (game?.classList.contains(state) && !window.__crashTimes[state])
            window.__crashTimes[state] = performance.now();
      };
      new MutationObserver(mark).observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class'],
      });
    });
  });
  await page.goto('/');
  const game = page.locator('#game');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  // Leave the first junction on its unsafe branch.
  await expect
    .poll(() => page.evaluate(() => Boolean(window.__crashTimes.crashing)), {
      timeout: 65000,
      intervals: [100, 100, 200],
    })
    .toBe(true);
  await page.screenshot({ path: 'test-results/crash-sequence.png' });
  await expect(game).toHaveClass('over', { timeout: 10000 });
  const result = await page.evaluate(() => ({
    elapsed: window.__crashTimes.over - window.__crashTimes.crashing,
    cueToOver: window.__crashTimes.over - window.__crashCueAt,
    sweeps: window.__crashSweeps,
  }));
  // React's first crash paint may be delayed by CPU-only graphics. Measure the
  // full timeline from the first impact audio sweep as well as the visible state.
  expect(result.elapsed).toBeGreaterThanOrEqual(500);
  expect(result.cueToOver).toBeGreaterThanOrEqual(1150);
  expect(result.sweeps).toBeGreaterThanOrEqual(5);
  await expect(page.locator('.run-points strong')).toHaveText('0 pts');
  await expect(page.getByText('Space also restarts the run.', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Play again', exact: true }).click();
  await expect(game).toHaveClass('running');
  expect(errors).toEqual([]);
});

test('personal best ties do not celebrate, double whistle fires once, later records save', async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.clock.install();
  await page.addInitScript(() => {
    localStorage.setItem('switchyard-distance-best-v1', '300');
    localStorage.setItem('switchyard-music', 'off');
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
    const Audio = window.AudioContext || window.webkitAudioContext,
      create = Audio.prototype.createOscillator;
    window.__sweeps = 0;
    window.__celebrations = 0;
    Audio.prototype.createOscillator = function () {
      const osc = create.call(this),
        ramp = osc.frequency.exponentialRampToValueAtTime.bind(osc.frequency);
      osc.frequency.exponentialRampToValueAtTime = (...args) => {
        window.__sweeps++;
        return ramp(...args);
      };
      return osc;
    };
    document.addEventListener('DOMContentLoaded', () => {
      let was = false;
      new MutationObserver(() => {
        const active = document.querySelector('#game')?.dataset.celebrating === 'yes';
        if (active && !was) window.__celebrations++;
        was = active;
      }).observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ['data-celebrating'],
      });
    });
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  // Rendering is covered above. Keep these state and audio assertions independent
  // of software-canvas throughput, which otherwise slows simulated time.
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  const game = page.locator('#game'),
    score = page.locator('.run-points strong'),
    switchControl = page.locator('#game');
  const advanceUntil = async (check) => {
    await expect
      .poll(
        async () => {
          await page.clock.runFor(100);
          return check();
        },
        { intervals: [0] },
      )
      .toBe(true);
  };
  await page.keyboard.press('ArrowRight');
  await advanceUntil(async () => (await score.textContent()) === '1 pts');
  await expect(game).toHaveAttribute('data-celebrating', 'no');
  // The next junction should always be taken along the safe side.
  if ((await switchControl.getAttribute('data-next-side')).includes('ONCOMING'))
    await page.keyboard.press('Space');
  await advanceUntil(async () => (await game.getAttribute('data-celebrating')) === 'yes');
  await expect(page.getByRole('status')).toContainText('NEW PERSONAL BEST');
  const saved = await page.evaluate(() =>
    Number(localStorage.getItem('switchyard-distance-best-v1')),
  );
  expect(saved).toBeGreaterThan(300);
  await expect
    .poll(() => page.evaluate(() => window.__sweeps), { timeout: 3000 })
    .toBeGreaterThanOrEqual(6);
  await advanceUntil(async () => (await game.getAttribute('data-celebrating')) === 'no');
  await expect(game).toHaveClass('running');
  if ((await switchControl.getAttribute('data-next-side')).includes('ONCOMING'))
    await page.keyboard.press('Space');
  await advanceUntil(() =>
    page.evaluate(
      (previous) => Number(localStorage.getItem('switchyard-distance-best-v1')) > previous,
      saved,
    ),
  );
  expect(await page.evaluate(() => window.__celebrations)).toBe(1);
  await expect(game).toHaveAttribute('data-celebrating', 'no');
  expect(errors).toEqual([]);
});

test('keyboard controls work after settings changes and pause focuses its dialog', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.getByRole('button', { name: 'Pause game' }).click();
  await page.getByRole('button', { name: 'Mute sound', exact: true }).click();
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#game')).toHaveAttribute('data-next-side', /^RIGHT/);
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#game')).toHaveAttribute('data-next-side', /^LEFT/);
  await page.keyboard.press('Escape');
  const dialog = page.getByRole('dialog', { name: 'Paused' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Resume', exact: true })).toBeFocused();
  await expect(page.locator('.hud')).toHaveAttribute('inert', '');
  await page.keyboard.press('Enter');
  await expect(page.locator('#game')).toHaveClass('running');
});

test('hidden cheat menu works on mobile and invincible runs do not save highscores', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.addInitScript(() => {
    localStorage.setItem('switchyard-distance-best-v1', '0');
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const game = page.locator('#game');
  const logo = page.getByRole('button', { name: 'Switchyard logo' });
  const reveal = async () => {
    for (let i = 0; i < 5; i++) await logo.click();
    await expect(page.getByRole('heading', { name: 'Cheat codes' })).toBeVisible();
  };
  const code = page.getByRole('textbox', { name: 'Enter code' });
  await expect(page.getByRole('heading', { name: 'Cheat codes' })).toHaveCount(0);
  await reveal();
  await code.fill('wrong');
  await code.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Invalid cheat code.');
  await expect(game).toHaveAttribute('data-invincible', 'no');
  await code.fill('ghosttrain');
  await code.press('ArrowLeft');
  await expect(game).toHaveClass('ready');
  await code.press('Enter');
  await expect(page.getByRole('status')).toContainText('Invincible mode enabled');
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(game).toHaveAttribute('data-invincible', 'yes');
  await expect(page.getByText('BEST · LOCKED', { exact: true })).toBeVisible();
  await page.clock.runFor(6500);
  await expect(game).toHaveClass('running');
  await expect(page.locator('.run-points strong')).not.toHaveText('0 pts');
  await expect(game).toHaveAttribute('data-celebrating', 'no');
  await expect(game).not.toHaveAttribute('data-wreck-count', '0');
  expect(await page.evaluate(() => localStorage.getItem('switchyard-distance-best-v1'))).toBe('0');
  await page.getByRole('button', { name: 'Pause game' }).click();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await reveal();
  await code.fill('NORMAL');
  await code.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Normal mode restored.');
  await expect(game).toHaveAttribute('data-invincible', 'no');
});

test('leaderboard remains usable when no backend is configured', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Leaderboard' }).click();
  await expect(page.getByRole('heading', { name: 'Leaderboard' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('player profile keeps the same ID after changing name and avatar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Edit profile' }).click();
  await page.getByRole('textbox', { name: 'Display name' }).fill('Rail Ace');
  await page.getByRole('button', { name: 'Fox', exact: true }).click();
  await page.getByRole('button', { name: 'Save profile' }).click();
  const before = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('switchyard-leaderboard-player')),
  );
  await page.getByRole('button', { name: 'Edit profile' }).click();
  await page.getByRole('textbox', { name: 'Display name' }).fill('Rail Hero');
  await page.getByRole('button', { name: 'Robot', exact: true }).click();
  await page.getByRole('button', { name: 'Save profile' }).click();
  const after = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('switchyard-leaderboard-player')),
  );
  expect(after.playerId).toBe(before.playerId);
  expect(after.nickname).toBe('Rail Hero');
  expect(after.avatar).toBe('robot');
  await page.getByRole('button', { name: 'Leaderboard' }).click();
  await expect(page.getByRole('button', { name: 'Stop competing' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toHaveCount(0);
});

test('swipe mode selects a branch; tap mode and desktop click still work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Swipe', exact: true }).click();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  const canvas = page.locator('#track');
  const game = page.locator('#game');
  await expect(game).toHaveAttribute('data-control-mode', 'swipe');
  const gesture = async (x, end) => {
    await canvas.dispatchEvent('pointerdown', {
      pointerType: 'touch',
      pointerId: 1,
      isPrimary: true,
      button: 0,
      clientX: x,
      clientY: 500,
    });
    await canvas.dispatchEvent('pointerup', {
      pointerType: 'touch',
      pointerId: 1,
      isPrimary: true,
      button: 0,
      clientX: end,
      clientY: 500,
    });
  };
  await gesture(120, 250);
  await expect(game).toHaveAttribute('data-next-side', /^RIGHT/);
  await gesture(250, 120);
  await expect(game).toHaveAttribute('data-next-side', /^LEFT/);
  await gesture(120, 124);
  await expect(game).toHaveAttribute('data-next-side', /^LEFT/);
  await canvas.click({ position: { x: 150, y: 500 } });
  await expect(game).toHaveAttribute('data-next-side', /^RIGHT/);
  await page.keyboard.press('Space');
  await expect(game).toHaveAttribute('data-next-side', /^LEFT/);
  await expect(page.getByRole('button', { name: 'Mute sound' })).toHaveCount(0);
  await expect(page.locator('.switch-button')).toHaveCount(0);
});

test('shop unlocks a 3D engine, spends points once, and remembers the equipped engine', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    if (!localStorage.getItem('switchyard-garage-v1')) {
      localStorage.setItem(
        'switchyard-garage-v1',
        JSON.stringify({ balance: 22, owned: ['golden'], selected: 'golden' }),
      );
    }
  });
  await page.goto('/');
  const game = page.locator('#game');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  await page.getByRole('button', { name: 'Train shop' }).click();
  await expect(page.getByRole('heading', { name: 'Train shop' })).toBeVisible();
  await page.getByRole('button', { name: 'Buy Bramble for 15 pts' }).click();
  await expect(game).toHaveAttribute('data-train-model', 'bramble');
  await expect(page.locator('.wallet strong')).toHaveText('7 pts');
  await expect(page.getByRole('button', { name: 'Bramble equipped' })).toBeDisabled();
  await page.getByRole('button', { name: 'Equip Golden Rail' }).click();
  await page.getByRole('button', { name: 'Equip Bramble' }).click();
  await expect(page.locator('.wallet strong')).toHaveText('7 pts');
  await page.reload();
  await expect(game).toHaveAttribute('data-train-model', 'bramble');
  await page.getByRole('button', { name: 'Train shop' }).click();
  await expect(page.locator('.wallet strong')).toHaveText('7 pts');
});
