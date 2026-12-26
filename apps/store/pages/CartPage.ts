import { Page } from '@playwright/test';
import { env } from '../config/env';

export class CartPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(`/${env.country}/cart`);
  }

  get rows() {
    return this.page.getByTestId('product-row');
  }
}
