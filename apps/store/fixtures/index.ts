import { test as base } from '@playwright/test';
import { StoreApi } from '../api/StoreApi';
import { env } from '../config/env';
import { StoreDriver } from '../drivers/StoreDriver';

export const test = base.extend<{ storeDriver: StoreDriver; storeApi: StoreApi }>({
  storeDriver: async ({ page }, use) => {
    await use(new StoreDriver(page));
  },
  storeApi: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({ baseURL: env.backendUrl });
    await use(new StoreApi(request));
    await request.dispose();
  },
});

export { expect } from '@playwright/test';
