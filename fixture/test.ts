import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { MockProducts } from '../helpers/mockProducts';
import { users } from '../test-data/users';

type MyFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  mockProducts: {
    available: () => Promise<void>;
    outOfStock: () => Promise<void>;
  };
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await use(loginPage);
  },

  productsPage: async ({ page, loginPage }, use) => {
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },

  mockProducts: async ({ page }, use) => {
    await use({
      available: () => MockProducts.mockAvailableProduct(page),
      outOfStock: () => MockProducts.mockOutOfStockProduct(page)
    });
  }
});

export { expect };
