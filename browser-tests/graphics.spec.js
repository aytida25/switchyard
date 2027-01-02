import { expect, test } from '@playwright/test';
import { GRAPHICS_KEY, GRAPHICS_OPTIONS } from '../src/graphicsSettings.mjs';

test('all graphics settings are optional, persistent and resettable in fallback mode', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : original.call(this, type, ...args);
    };
  });
  await page.setViewportSize({ width: 390, height: 650 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: 'Graphics', exact: true }).click();
  await expect(page.getByText('2D mode: only particles apply.', { exact: false })).toBeVisible();
  for (const [key, label] of GRAPHICS_OPTIONS) {
    const toggle = page.getByRole('switch', { name: label, exact: true });
    await expect(toggle).toHaveAttribute('aria-checked', String(key === 'particles'));
    await toggle.click();
  }
  await page.reload();
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: 'Graphics', exact: true }).click();
  for (const [key, label] of GRAPHICS_OPTIONS) {
    await expect(page.getByRole('switch', { name: label, exact: true })).toHaveAttribute(
      'aria-checked',
      String(key !== 'particles'),
    );
  }
  await page.getByRole('button', { name: 'Reset graphics' }).click();
  for (const [key, label] of GRAPHICS_OPTIONS) {
    await expect(page.getByRole('switch', { name: label, exact: true })).toHaveAttribute(
      'aria-checked',
      String(key === 'particles'),
    );
  }
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Graphics', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('all optional 3D effects render together and can be disabled without losing WebGL', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 360, height: 480 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /THREE|WebGL|shader/i.test(message.text())) {
      errors.push(message.text());
    }
  });
  await page.addInitScript(
    ({ key, options }) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(
          key,
          JSON.stringify(Object.fromEntries(options.map((id) => [id, true]))),
        );
    },
    { key: GRAPHICS_KEY, options: GRAPHICS_OPTIONS.map(([id]) => id) },
  );
  await page.goto('/');
  const game = page.locator('#game');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  await page
    .locator('.world-canvas')
    .evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: 'Graphics', exact: true }).click();
  await expect(page.getByRole('switch', { name: 'Ambient occlusion' })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await page.getByRole('button', { name: 'Reset graphics' }).click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(game).toHaveClass('running');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  expect(errors).toEqual([]);
});
