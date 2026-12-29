import { defineConfig } from '@playwright/test';
const port = Number(process.env.SWITCHYARD_TEST_PORT || 4173);
const url = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: './browser-tests',
  timeout: 30000,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: url,
    headless: true,
    channel: process.env.SWITCHYARD_BROWSER || undefined,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: {
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command: `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port ${port} --strictPort`,
    url,
    timeout: 30000,
  },
});
