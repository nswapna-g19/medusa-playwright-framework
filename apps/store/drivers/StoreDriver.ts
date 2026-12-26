import { Page } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { ProductPage } from '../pages/ProductPage';
import { StorePage } from '../pages/StorePage';

export class StoreDriver {
  private readonly store: StorePage;
  private readonly product: ProductPage;
  private readonly cart: CartPage;

  constructor(page: Page) {
    this.store = new StorePage(page);
    this.product = new ProductPage(page);
    this.cart = new CartPage(page);
  }

  async addProductToCart(name: string, size: string) {
    await this.store.open();
    await this.store.openProduct(name);
    await this.product.selectSize(size);
    await this.product.addToCart();
  }

  async openCart() {
    await this.cart.open();
    return this.cart.rows;
  }
}
