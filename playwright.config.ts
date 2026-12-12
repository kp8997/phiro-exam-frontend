import { defineConfig, devices } from '@playwright/test';

const APP_URL = 'http://localhost:5173';
const RATE_LIMIT_WINDOW_MS = 60_000;

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  retries: 1,
  timeout: RATE_LIMIT_WINDOW_MS * 2,
  expect: { timeout: RATE_LIMIT_WINDOW_MS + 5_000 },
  use: {
    baseURL: APP_URL,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: APP_URL,
    reuseExistingServer: true,
  },
});
