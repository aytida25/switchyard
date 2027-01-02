import { expect, test } from '@playwright/test';

test('bundled 3D models load with five connected vehicles and overhead camera', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 650 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /THREE|WebGL|shader/i.test(message.text())) {
      errors.push(message.text());
    }
  });
  await page.goto('/');
  const game = page.locator('#game');
  const canvas = page.locator('.world-canvas');
  await expect(game).toHaveAttribute('data-renderer', '3D');
  await expect(canvas).toHaveAttribute('data-consist', '5');
  await expect(canvas).toHaveAttribute('data-rolling-stock', 'imported', { timeout: 30000 });
  await page.getByRole('button', { name: 'Settings' }).click();
  for (const mode of ['dynamic', 'cinematic', 'steady']) {
    await page.getByRole('button', { name: 'Camera: ' + mode + '. Change camera mode' }).click();
  }
  await expect(
    page.getByRole('button', { name: 'Camera: overhead. Change camera mode' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(game).toHaveClass('running');
  await expect(
    page.getByRole('button', { name: 'Camera: overhead. Change camera mode' }),
  ).toBeVisible();
  await expect(canvas).toHaveAttribute('data-rolling-stock', 'imported');
  expect(errors).toEqual([]);
});
