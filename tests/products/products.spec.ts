
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Products functionality', () => {

    let loginPage: LoginPage;
    let productsPage: ProductsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');

        productsPage = new ProductsPage(page);
    });

    test('Products are displayed successfully', async () => {

        await expect(productsPage.productNames).toHaveCount(6);

    });

    test('Products can be sorted by price low to high', async () => {

        await productsPage.sortByPriceLowToHigh();

        await expect(productsPage.productPrices).toHaveText([
            '$7.99',
            '$9.99',
            '$15.99',
            '$15.99',
            '$29.99',
            '$49.99'
        ]);

    });

    test('User can add a product to the cart', async () => {

        await productsPage.addProductToCart('Sauce Labs Backpack');

        await expect(productsPage.cartBadge).toHaveText('1');

    });

});
