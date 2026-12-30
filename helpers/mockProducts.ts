import { Page } from '@playwright/test';
import { products } from '../test-data/products';

export class MockProducts {

  static async mockAvailableProduct(page: Page) {

    await page.route('**/api/products', async route => {

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(products.available)
      });

    });

  }

  static async mockOutOfStockProduct(page: Page) {

    await page.route('**/api/products', async route => {

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(products.outOfStock)
      });

    });

  }

}