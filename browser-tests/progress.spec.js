import { test, expect } from '@playwright/test';

test('a guest run survives a failed upload and becomes ranked after naming', async ({
  page,
  request,
  baseURL,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 844 });
  // Serve the actual production build at its hosted origin without issuing any
  // requests to the live game or Supabase. The progress API is a fixture.
  await page.route('https://aytida25.github.io/switchyard/**', async (route) => {
    const path = new URL(route.request().url()).pathname.replace('/switchyard/', '/');
    const response = await request.get(baseURL + path);
    await route.fulfill({ response });
  });
  let missingNetwork = true;
  let playerId = null;
  let token = null;
  const firstRuns = new Set();
  let snapshot = {
    profile: { nickname: '', avatar: 'conductor' },
    garage: { balance: 0, owned: ['golden'], selected: 'golden' },
    bestDistance: 0,
    rank: null,
    revision: 0,
  };
  const headers = {
    'Access-Control-Allow-Origin': 'https://aytida25.github.io',
    'Access-Control-Allow-Headers': 'apikey, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };
  await page.route('**/functions/v1/progress', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (req.method() === 'GET') {
      const scores =
        snapshot.profile.nickname && snapshot.bestDistance
          ? [
              {
                nickname: snapshot.profile.nickname,
                avatar: snapshot.profile.avatar,
                distance_meters: snapshot.bestDistance,
              },
            ]
          : [];
      return route.fulfill({ headers, json: { scores } });
    }
    const body = req.postDataJSON();
    if (playerId === null) {
      playerId = body.playerId;
      token = body.secret;
    }
    expect(body.playerId).toBe(playerId);
    expect(body.secret).toBe(token);
    if (body.action === 'issue')
      return route.fulfill({
        headers,
        json: {
          ticket: {
            id: crypto.randomUUID(),
            seed: 1,
            expiresAt: new Date(Date.now() + 86400000).toISOString(),
          },
        },
      });
    if (body.action === 'run') {
      if (missingNetwork)
        return route.fulfill({ status: 503, headers, json: { error: 'Offline fixture' } });
      if (!firstRuns.has(body.runId)) {
        firstRuns.add(body.runId);
        snapshot = {
          ...snapshot,
          bestDistance: body.proof.distance,
          revision: snapshot.revision + 1,
        };
      }
    }
    if (body.action === 'profile') {
      snapshot = {
        ...snapshot,
        profile: { nickname: body.nickname, avatar: body.avatar },
        rank: snapshot.bestDistance ? 1 : null,
        revision: snapshot.revision + 1,
      };
    }
    return route.fulfill({ headers, json: snapshot });
  });
  await page.goto('https://aytida25.github.io/switchyard/');
  await expect(page.getByRole('button', { name: 'Edit profile' })).toContainText('Guest');
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.locator('#game')).toHaveClass('running');
  await page.waitForTimeout(600);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Run recovered' })).toBeVisible();
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await expect(page.getByText('Run queued · will sync automatically')).toBeVisible({
    timeout: 30000,
  });
  // The hit is already persisted even if the player never reads the result.
  const keys = await page.evaluate(() =>
    Object.keys(localStorage).filter((key) => key.startsWith('switchyard-run-v3:')),
  );
  expect(keys).toHaveLength(1);
  missingNetwork = false;
  await page.reload();
  await expect.poll(() => firstRuns.size, { timeout: 15000 }).toBe(1);
  await page.getByRole('button', { name: 'Leaderboard' }).click();
  await expect(
    page.getByText('Guest results are saved privately.', { exact: false }),
  ).toBeVisible();
  await expect(page.getByText('No distance records yet. Be the first!')).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Edit profile' }).click();
  await page.getByRole('textbox', { name: 'Display name' }).fill('Rail Guest');
  await page.getByRole('button', { name: 'Save profile' }).click();
  await expect.poll(() => snapshot.profile.nickname, { timeout: 15000 }).toBe('Rail Guest');
  await page.getByRole('button', { name: 'Leaderboard' }).click();
  await expect(page.getByText('Rail Guest', { exact: true })).toBeVisible();
  await expect(page.getByText('Your rank: #1')).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('button', { name: 'Account recovery' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Account recovery' }).click();
  await page.getByRole('button', { name: 'Show my recovery code' }).click();
  await expect(page.getByRole('textbox', { name: 'My recovery code' })).toHaveValue(
    playerId + '.' + token,
  );
  await page.getByRole('button', { name: 'Hide recovery code' }).click();
  await expect(page.getByRole('textbox', { name: 'My recovery code' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('button', { name: 'Account recovery' })).toHaveCount(0);
});
