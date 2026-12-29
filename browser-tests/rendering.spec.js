import { expect, test } from '@playwright/test';

async function disableWebGL(page) {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : original.call(this, type, ...args);
    };
  });
}

async function canvasFrame(page) {
  return page.locator('#track').evaluate(async (canvas) => {
    // Read after the render loop has painted the requested mode.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return canvas.toDataURL();
  });
}

test('context loss releases the 3D canvas and keeps the run playable in 2D', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 480 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const game = page.locator('#game');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.keyboard.press('ArrowRight');
  await page.locator('.world-canvas').evaluate((canvas) => {
    const context = canvas.getContext('webgl2');
    context.getExtension('WEBGL_lose_context').loseContext();
  });
  await expect(game).toHaveAttribute('data-renderer', '2D');
  await expect(page.locator('.world-canvas')).toHaveCount(0);
  await expect(game).toHaveClass('running');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.switch-button')).toHaveAttribute('aria-label', /^Switch track: LEFT/);
  await page.getByRole('button', { name: 'Pause game' }).click();
  await expect(game).toHaveClass('paused');
  expect(errors).toEqual([]);
});

test('failed 3D initialization removes its canvas before the 2D fallback', async ({ page }) => {
  await page.addInitScript(() => {
    const original = ResizeObserver.prototype.observe;
    let failed = false;
    ResizeObserver.prototype.observe = function (element, ...args) {
      if (element.id === 'track' && !failed) {
        failed = true;
        throw new Error('Simulated initialization failure');
      }
      return original.call(this, element, ...args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', '2D');
  await expect(page.locator('.world-canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('reduced motion keeps the 2D title scenery still', async ({ page }) => {
  await disableWebGL(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', '2D');
  const frame = await canvasFrame(page);
  // Sample across enough frames to detect the signal pulse and steam animation.
  await page.waitForTimeout(300);
  expect(await canvasFrame(page)).toBe(frame);
});

test('pausing freezes 2D decorative animation', async ({ page }) => {
  await disableWebGL(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.keyboard.press('ArrowRight');
  await page.getByRole('button', { name: 'Pause game' }).click();
  await expect(page.locator('#game')).toHaveClass('paused');
  const frame = await canvasFrame(page);
  await page.waitForTimeout(300);
  expect(await canvasFrame(page)).toBe(frame);
});
