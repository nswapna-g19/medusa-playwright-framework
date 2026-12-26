import { env } from '../../config/env';
import { expect, test } from '../../fixtures';

test.describe('Store cart API', { tag: ['@store', '@api'] }, () => {
  test('creates a cart and adds an item', async ({ storeApi }) => {
    const region = await storeApi.regionFor(env.country);
    const variantId = await storeApi.variantId('sweatshirt', 'M', region.id);

    const cart = await storeApi.createCart(region.id);
    const updated = await storeApi.addItem(cart.id, variantId, 2);

    expect(updated.id).toBe(cart.id);
    expect(updated.items).toHaveLength(1);
    expect(updated.items[0]).toMatchObject({ variant_id: variantId, quantity: 2 });
  });

  test('rejects a request without a publishable key', async ({ request }) => {
    const response = await request.get(`${env.backendUrl}/store/products`);
    expect(response.status()).toBe(400);
  });
});
