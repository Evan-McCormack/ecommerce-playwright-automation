import { test, expect } from '@playwright/test';

test('should handle a delayed API response', async ({ page }) => {

  await page.route('**/api/products', async route => {

    // Simulate a 3-second API delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          id: 1,
          title: 'Mock Laptop',
          price: 999
        }
      ])
    });

  });

  await page.goto('https://www.saucedemo.com');

  const startTime = Date.now();

  const products = await page.evaluate(async () => {
    const response = await fetch('/api/products');
    return await response.json();
  });

  const elapsedTime = Date.now() - startTime;

  expect(products).toHaveLength(1);
  expect(elapsedTime).toBeGreaterThanOrEqual(3000);

});