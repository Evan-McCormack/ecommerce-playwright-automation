import { test, expect } from '@playwright/test';

test('should handle a mocked API server error', async ({ page }) => {

  // Intercept the API request
  await page.route('**/api/products', async route => {

    // Return a simulated server error
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Internal Server Error'
      })
    });

  });

  // Open the website
  await page.goto('https://www.saucedemo.com');

  // Make an API request from the browser
  const response = await page.evaluate(async () => {

    const result = await fetch('/api/products');

    return {
      status: result.status,
      body: await result.json()
    };

  });

  // Verify the mocked error response
  expect(response.status).toBe(500);
  expect(response.body.message).toBe('Internal Server Error');

});