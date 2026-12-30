
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';

test('Complete purchase successfully', async ({ page }) => {

    // Initialise page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const overviewPage = new CheckoutOverviewPage(page);

    // Step 1: Login
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);

    // Step 2: Add products
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');

    await expect(productsPage.cartBadge).toHaveText('2');

    // Step 3: Open shopping cart
    await cartPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);

    // Step 4: Proceed to checkout
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    // Step 5: Enter customer information
    await checkoutPage.enterCheckoutInformation(
        'John',
        'Smith',
        'D01 Dublin'
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    // Step 6: Verify order details
    await expect(overviewPage.itemTotal)
        .toHaveText('Item total: $39.98');

    await expect(overviewPage.tax)
        .toHaveText('Tax: $3.20');

    await expect(overviewPage.total)
        .toHaveText('Total: $43.18');

    // Step 7: Complete purchase
    await overviewPage.finishOrder();

    // Step 8: Verify order confirmation
    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(
        page.locator('[data-test="complete-header"]')
    ).toHaveText('Thank you for your order!');

});