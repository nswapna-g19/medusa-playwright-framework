import { defineConfig, devices } from '@playwright/test';
import { env } from './apps/store/config/env';

export default defineConfig({
  testDir: './apps',
  testMatch: '**/*.spec.ts',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  workers: 1,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright']],
  use: {
    baseURL: env.storefrontUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'api', testMatch: '**/tests/api/**/*.spec.ts' },
    { name: 'chromium', testIgnore: '**/tests/api/**', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testIgnore: '**/tests/api/**', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testIgnore: '**/tests/api/**', use: { ...devices['Desktop Safari'] } },
  ],
});
