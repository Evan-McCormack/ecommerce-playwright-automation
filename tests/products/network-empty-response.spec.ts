import { test, expect } from '@playwright/test';

test('should handle an empty product response', async ({ page }) => {

  await page.route('**/api/products', async route => {

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([])
    });

  });

  await page.goto('https://www.saucedemo.com');

  const products = await page.evaluate(async () => {

    const response = await fetch('/api/products');

    return await response.json();

  });

  expect(products).toEqual([]);
  expect(products).toHaveLength(0);

});