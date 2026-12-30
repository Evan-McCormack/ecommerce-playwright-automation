
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/users';

test.describe('Login functionality', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('Successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.standard.username,
        users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);
    });

    test('Unsuccessful login with invalid password', async ({ page }) => {

        await loginPage.login(users.invalid.username, users.invalid.password);

        await expect(loginPage.errorMessage)
            .toBeVisible();

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');
    });

    test('Unsuccessful login with empty credentials', async ({ page }) => {

        await loginPage.login('', '');

        await expect(loginPage.errorMessage)
            .toBeVisible();

        await expect(loginPage.errorMessage)
            .toContainText('Username is required');
    });

});