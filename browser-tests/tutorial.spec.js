import { test, expect } from '@playwright/test';

test('guided practice teaches all four decisions without crediting progress', async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
    localStorage.setItem('switchyard-sound', 'off');
    localStorage.setItem('switchyard-music', 'off');
  });
  await page.goto('/');
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const game = page.locator('#game');
  const guide = page.getByRole('complementary', { name: 'Guided practice' });
  await page.getByRole('button', { name: 'How to play' }).click();
  await expect(guide).toContainText('PRACTICE · 1/4');
  const bounds = await guide.boundingBox();
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(844);
  await page.screenshot({ path: 'test-results/tutorial-guide.png' });
  // Keep the real frame loop, but avoid rasterizing a full mobile canvas
  // thousands of times while the virtual clock advances.
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.clock.runFor(4000);
  const stopped = await page.locator('.stats .stat:first-child strong').innerText();
  await page.clock.runFor(1000);
  await expect(page.locator('.stats .stat:first-child strong')).toHaveText(stopped);
  await expect(game).toHaveClass('running');
  const directions = ['Right', 'Left', 'Right', 'Right'];
  for (let index = 0; index < directions.length; index++) {
    await expect(guide).toContainText('PRACTICE · ' + (index + 1) + '/4');
    if (index === 3) {
      await expect(guide).toContainText('Needle in green');
      await expect(guide).toContainText('In red, use the clear branch.');
      await page.keyboard.press('ArrowLeft');
      await expect(guide).not.toContainText('Left branch selected');
    }
    await page.keyboard.press('Arrow' + directions[index]);
    await expect(guide).toContainText(directions[index] + ' branch selected');
    // Lesson four may already have the correct branch selected, so inspect
    // the crossing guide before the train has time to lock that switch.
    await page.clock.runFor(index === 2 ? 1500 : 6000);
  }
  await expect(page.getByRole('heading', { name: 'Practice complete' })).toBeVisible();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await expect(game).toHaveClass('ready');
  await expect(guide).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Train shop' })).toContainText('0 pts');
  await expect(page.locator('.menu-record strong')).toHaveText('0.00 km');
});

test('speed test is a separate unranked run accessible in settings', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
    localStorage.setItem('switchyard-sound', 'off');
    localStorage.setItem('switchyard-music', 'off');
    localStorage.setItem('switchyard-distance-best-v1', '0');
  });
  await page.goto('/');
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const game = page.locator('#game');
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Speed test Unranked' }).click();
  await expect(game).toHaveClass('running');
  await expect(page.getByText('TEST DISTANCE', { exact: true })).toBeVisible();
  await expect(page.getByText('BEST · LOCKED', { exact: true })).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'Guided practice' })).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await page.clock.runFor(5000);
  await expect(page.locator('.run-points strong')).not.toHaveText('0 pts');
  await page.getByRole('button', { name: 'Pause game' }).click();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await expect(page.getByRole('button', { name: 'Train shop' })).toContainText('0 pts');
  await expect(page.locator('.menu-record strong')).toHaveText('0.00 km');
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Speed test Unranked' }).click();
  // The first branch is unsafe unless we steer. Test a natural collision and retry.
  await page.clock.runFor(8000);
  await expect(game).toHaveClass('over');
  await expect(page.getByText('SPEED TEST COMPLETE')).toBeVisible();
  await page.getByRole('button', { name: 'Test again' }).click();
  await expect(page.getByText('TEST DISTANCE', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Pause game' }).click();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByText('DISTANCE', { exact: true })).toBeVisible();
  await expect(page.getByText('TEST DISTANCE', { exact: true })).toHaveCount(0);
});

test('speed trial reaches a paired crossing with readable gauges in mobile fallback', async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
    const random = Crypto.prototype.getRandomValues;
    Crypto.prototype.getRandomValues = function (array) {
      if (array instanceof Uint32Array && array.length === 1) {
        array[0] = 2;
        return array;
      }
      return random.call(this, array);
    };
    localStorage.setItem('switchyard-sound', 'off');
    localStorage.setItem('switchyard-music', 'off');
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const game = page.locator('#game');
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = true;
  });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Speed test Unranked' }).click();
  await game.evaluate((element) => {
    // Drive the existing clear branches until the first paired crossing.
    // Pause there to inspect the new challenge, not just the menu.
    const steer = () => {
      if (!element.classList.contains('running')) return;
      if (element.dataset.dualCrossing === 'yes') {
        observer.disconnect();
        document.querySelector('#pause').click();
      } else if (/ONCOMING|TIMED/.test(element.dataset.nextSide)) {
        document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }));
      }
    };
    const observer = new MutationObserver(steer);
    observer.observe(element, {
      attributes: true,
      attributeFilter: ['class', 'data-next-side', 'data-dual-crossing'],
    });
    steer();
  });
  // The deterministic seed reaches its first paired crossing before 90 seconds.
  for (let i = 0; i < 90 && (await game.getAttribute('data-dual-crossing')) !== 'yes'; i++) {
    await page.clock.runFor(1000);
  }
  await expect(game).toHaveAttribute('data-dual-crossing', 'yes');
  await expect(game).toHaveClass('paused');
  await page.locator('#track').evaluate((canvas) => {
    canvas.hidden = false;
  });
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await page.clock.runFor(50);
  await expect(game).toHaveAttribute('data-dual-crossing', 'yes');
  await expect(game).toHaveClass('running');
  await page.screenshot({ path: 'test-results/paired-crossing-mobile.png' });
  expect(errors).toEqual([]);
});
