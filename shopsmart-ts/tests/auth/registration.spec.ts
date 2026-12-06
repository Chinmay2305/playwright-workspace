import { test, expect } from '../fixtures';
import { buildUser } from '../../test-data/testUser';

test.describe('Authentication - Registration', () => {

    test('TC01 - Register a new user and delete the account', async ({ homePage, loginPage, registrationPage }) => {
        const user = buildUser();

        await homePage.goto();
        await expect(homePage.slider).toBeVisible();

        await homePage.header.goToSignupLogin();
        await expect(loginPage.signupHeading).toBeVisible();

        await registrationPage.signup(user.name, user.email);
        await expect(registrationPage.accountInfoHeading).toBeVisible();

        await registrationPage.fillAccountInformation(user);
        await expect(registrationPage.accountCreated).toBeVisible();

        await registrationPage.continueButton.click();
        await expect(homePage.header.loggedInAs(user.name)).toBeVisible();

        await homePage.header.deleteAccount();
        await expect(registrationPage.accountDeleted).toBeVisible();
        await registrationPage.continueButton.click();
    });

    test('TC05 - Register with an existing email shows an error', async ({ homePage, loginPage, registrationPage, registeredUser }) => {
        await homePage.goto();
        await homePage.header.goToSignupLogin();
        await expect(loginPage.signupHeading).toBeVisible();

        await registrationPage.signup('Duplicate User', registeredUser.email);
        await expect(loginPage.signupError).toBeVisible();
    });

});