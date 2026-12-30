import { test, expect } from '@playwright/test';

test('should handle an unauthorised API response', async ({ page }) => {

  await page.route('**/api/user/profile', async route => {

    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Unauthorised access',
        error: 'Invalid or expired token'
      })
    });

  });

  await page.goto('https://www.saucedemo.com');

  const response = await page.evaluate(async () => {

    const result = await fetch('/api/user/profile');

    return {
      status: result.status,
      body: await result.json()
    };

  });

  expect(response.status).toBe(401);
  expect(response.body.message).toBe('Unauthorised access');
  expect(response.body.error).toBe('Invalid or expired token');

});