import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';

export class StoreApi {
  constructor(private readonly request: APIRequestContext) {}

  private get headers() {
    if (!env.publishableKey) throw new Error('PUBLISHABLE_KEY is missing. Add it to your .env file.');
    return { 'x-publishable-api-key': env.publishableKey };
  }

  private async json(response: APIResponse) {
    if (!response.ok()) {
      throw new Error(`${response.status()} ${response.url()}: ${await response.text()}`);
    }
    return response.json();
  }

  async regionFor(country: string): Promise<{ id: string }> {
    const { regions } = await this.json(
      await this.request.get('/store/regions', { headers: this.headers }),
    );
    const region = regions.find((r: any) => r.countries?.some((c: any) => c.iso_2 === country));
    if (!region) throw new Error(`No region for country "${country}"`);
    return region;
  }

  async variantId(handle: string, title: string, regionId: string): Promise<string> {
    const { products } = await this.json(
      await this.request.get('/store/products', {
        headers: this.headers,
        params: { handle, region_id: regionId },
      }),
    );
    const variant = products[0]?.variants?.find((v: any) => v.title === title);
    if (!variant) throw new Error(`Variant ${title} of "${handle}" not found`);
    return variant.id;
  }

  async createCart(regionId: string) {
    const { cart } = await this.json(
      await this.request.post('/store/carts', { headers: this.headers, data: { region_id: regionId } }),
    );
    return cart;
  }

  async addItem(cartId: string, variantId: string, quantity: number) {
    const { cart } = await this.json(
      await this.request.post(`/store/carts/${cartId}/line-items`, {
        headers: this.headers,
        data: { variant_id: variantId, quantity },
      }),
    );
    return cart;
  }
}
