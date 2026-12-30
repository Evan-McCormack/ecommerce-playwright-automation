import { test, expect } from '../../fixture/test';

test('should return an out-of-stock product', async ({ page, mockProducts }) => {

  // Use our reusable mock helper
  await mockProducts.outOfStock();

  await page.goto('https://www.saucedemo.com');

  // Request the mocked API
  const product = await page.evaluate(async () => {

    const response = await fetch('/api/products');

    return await response.json();

  });

  // Verify the product information
  expect(product.name).toBe('Gaming Phone');
  expect(product.stock).toBe(0);
  expect(product.available).toBe(false);

});