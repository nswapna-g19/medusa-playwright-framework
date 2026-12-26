import { expect, test } from '../../fixtures';

test('shopper can add a sweatshirt to the cart', { tag: ['@store', '@smoke'] }, async ({ storeDriver }) => {
  await test.step('add a size M sweatshirt', async () => {
    await storeDriver.addProductToCart('Medusa Sweatshirt', 'M');
  });

  await test.step('cart shows the chosen item', async () => {
    const rows = await storeDriver.openCart();
    await expect(rows).toHaveCount(1);
    await expect(rows.getByTestId('product-title')).toHaveText('Medusa Sweatshirt');
    await expect(rows.getByTestId('product-variant')).toHaveText('Variant: M');
  });
});
