import { Page } from '@playwright/test';
import { env } from '../config/env';

export class StorePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(`/${env.country}/store`);
  }

  async openProduct(name: string) {
    await this.page.getByTestId('product-wrapper').filter({ hasText: name }).click();
    await this.page.waitForURL('**/products/**');
  }
}
