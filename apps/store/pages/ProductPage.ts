import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async selectSize(size: string) {
    await this.page
      .getByTestId('product-options')
      .getByTestId('option-button')
      .getByText(size, { exact: true })
      .click();
    // The store puts the chosen variant in the URL; wait until that has happened.
    await this.page.waitForURL(/v_id=/);
  }

  async addToCart() {
    await this.page.getByTestId('add-product-button').click();
    await this.page.getByTestId('nav-cart-link').filter({ hasText: 'Cart (1)' }).waitFor();
  }
}
