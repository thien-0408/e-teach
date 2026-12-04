import { defineConfig } from '@playwright/test';

const port = process.env.STUDYROOM_STATIC_TEST_PORT ?? '3175';
const origin = 'http://localhost:' + port;

export default defineConfig({
  testDir: 'tests',
  testMatch: 'static-studyroom.spec.ts',
  outputDir: '.artifacts/static-playwright',
  use: {
    baseURL: origin,
    trace: 'retain-on-failure',
    launchOptions: process.env.STUDYROOM_CHROMIUM_PATH
      ? { executablePath: process.env.STUDYROOM_CHROMIUM_PATH }
      : {},
  },
  webServer: {
    command: 'bun run start',
    url: origin,
    env: { PORT: port },
  },
});
