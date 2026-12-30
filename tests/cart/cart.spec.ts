
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('Shopping cart and checkout', () => {

    let loginPage: LoginPage;
    let productsPage: ProductsPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');

        await productsPage.addProductToCart('Sauce Labs Backpack');
        await productsPage.addProductToCart('Sauce Labs Bike Light');
    });

    test('Verify products in shopping cart', async ({ page }) => {

        await cartPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(2);

        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
        await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();

    });

    test('Remove a product from the cart', async () => {

        await cartPage.openCart();

        await cartPage.removeProduct('Sauce Labs Backpack');

        await expect(cartPage.cartItems).toHaveCount(1);

    });

    test('Proceed to checkout information', async ({ page }) => {

        await cartPage.openCart();
        await cartPage.proceedToCheckout();

        await expect(page).toHaveURL(/checkout-step-one.html/);

    });

    test('Validate mandatory checkout fields', async () => {

        await cartPage.openCart();
        await cartPage.proceedToCheckout();

        await checkoutPage.continueCheckout();

        await expect(checkoutPage.errorMessage)
            .toContainText('First Name is required');

    });

});