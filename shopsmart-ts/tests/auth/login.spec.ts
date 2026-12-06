import { test, expect } from '../fixtures';

test.describe('Authentication - Login and Logout', () => {

    test('TC02 - Login with correct email and password', async ({ homePage, loginPage, registeredUser }) => {
        await homePage.goto();
        await homePage.header.goToSignupLogin();
        await expect(loginPage.loginHeading).toBeVisible();

        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();
    });

    test('TC03 - Login with incorrect email and password shows an error', async ({ loginPage }) => {
        await loginPage.goto();
        await expect(loginPage.loginHeading).toBeVisible();

        await loginPage.login(`invalid.${Date.now()}@example.com`, 'WrongPassword@123');
        await expect(loginPage.loginError).toBeVisible();
    });

    test('TC04 - Logout after a successful login', async ({ page, loginPage, registeredUser }) => {
        await loginPage.goto();
        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();

        await loginPage.header.logout();
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(page).toHaveURL(/\/login$/);
    });

});