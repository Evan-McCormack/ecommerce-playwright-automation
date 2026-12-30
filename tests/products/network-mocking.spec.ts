import { test, expect } from '../../fixture/test';
import { MockProducts } from '../../helpers/mockProducts';

test('should return an available product', async ({ page, mockProducts }) => {

  await mockProducts.available();

  await page.goto('https://www.saucedemo.com');

  const product = await page.evaluate(async () => {

    const response = await fetch('/api/products');

    return await response.json();

  });

  expect(product.name).toBe('Gaming Laptop');
  expect(product.stock).toBe(10);
  expect(product.available).toBe(true);

});