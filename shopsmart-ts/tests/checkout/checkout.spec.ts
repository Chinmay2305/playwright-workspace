import { test, expect } from '../fixtures';
import { buildUser, paymentCard } from '../../test-data/testUser';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

/** Adds the first product to the cart and proceeds to checkout (logged-in users only). */
async function addFirstProductAndCheckout(productsPage: ProductsPage, cartPage: CartPage): Promise<void> {
    await productsPage.goto();
    await productsPage.addToCart(0);
    await productsPage.cartModal.viewCart();
    await cartPage.proceedToCheckout();
}
test.describe.configure({ timeout: 300_000 });
test.describe('Checkout - Orders, Addresses and Invoice', () => {

    test('TC14 - Place order: register while checking out', async ({
        page, homePage, productsPage, cartPage, registrationPage, checkoutPage, paymentPage,
    }) => {
        const user = buildUser();

        await homePage.goto();
        await expect(homePage.slider).toBeVisible();

        await productsPage.goto();
        await productsPage.addToCart(0);
        await productsPage.cartModal.viewCart();
        await expect(page).toHaveURL(/\/view_cart/);

        await cartPage.proceedToCheckout();
        await cartPage.checkoutModalRegisterLogin.click();

        await registrationPage.registerNewUser(user);
        await expect(registrationPage.accountCreated).toBeVisible();
        await registrationPage.continueButton.click();
        await expect(registrationPage.header.loggedInAs(user.name)).toBeVisible();

        await registrationPage.header.goToCart();
        await cartPage.proceedToCheckout();
        await checkoutPage.expectAddress(user);
        await expect(checkoutPage.reviewHeading).toBeVisible();
        await checkoutPage.placeOrder('Please deliver between 10am and 6pm.');

        await paymentPage.pay(paymentCard);
        await expect(paymentPage.orderPlaced).toBeVisible();
        await expect(paymentPage.successMessage).toBeVisible();

        await paymentPage.header.deleteAccount();
        await expect(registrationPage.accountDeleted).toBeVisible();
        await registrationPage.continueButton.click();
    });

    test('TC15 - Place order: register before checkout', async ({
        homePage, productsPage, cartPage, registrationPage, checkoutPage, paymentPage,
    }) => {
        const user = buildUser();

        await homePage.goto();
        await homePage.header.goToSignupLogin();
        await registrationPage.registerNewUser(user);
        await expect(registrationPage.accountCreated).toBeVisible();
        await registrationPage.continueButton.click();
        await expect(homePage.header.loggedInAs(user.name)).toBeVisible();

        await addFirstProductAndCheckout(productsPage, cartPage);
        await checkoutPage.expectAddress(user);
        await expect(checkoutPage.reviewHeading).toBeVisible();
        await checkoutPage.placeOrder('Order placed by an automated test.');

        await paymentPage.pay(paymentCard);
        await expect(paymentPage.orderPlaced).toBeVisible();
        await expect(paymentPage.successMessage).toBeVisible();

        await paymentPage.header.deleteAccount();
        await expect(registrationPage.accountDeleted).toBeVisible();
        await registrationPage.continueButton.click();
    });

    test('TC16 - Place order: login before checkout', async ({
        loginPage, productsPage, cartPage, checkoutPage, paymentPage, registeredUser,
    }) => {
        await loginPage.goto();
        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();

        await addFirstProductAndCheckout(productsPage, cartPage);
        await expect(checkoutPage.reviewHeading).toBeVisible();
        await checkoutPage.placeOrder('Order placed by an automated test.');

        await paymentPage.pay(paymentCard);
        await expect(paymentPage.orderPlaced).toBeVisible();
        await expect(paymentPage.successMessage).toBeVisible();
    });

    test('TC23 - Verify address details on the checkout page', async ({
        loginPage, productsPage, cartPage, checkoutPage, registeredUser,
    }) => {
        await loginPage.goto();
        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();

        await addFirstProductAndCheckout(productsPage, cartPage);
        await expect(checkoutPage.addressHeading).toBeVisible();
        await checkoutPage.expectAddress(registeredUser);
    });

    test('TC24 - Download the invoice after placing an order', async ({
        page, loginPage, productsPage, cartPage, checkoutPage, paymentPage, registeredUser,
    }) => {
        await loginPage.goto();
        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();

        await addFirstProductAndCheckout(productsPage, cartPage);
        await checkoutPage.placeOrder('Please include an invoice.');
        await paymentPage.pay(paymentCard);
        await expect(paymentPage.successMessage).toBeVisible();

        const downloadPromise = page.waitForEvent('download');
        await paymentPage.downloadInvoice.click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toMatch(/invoice/i);

        await paymentPage.continueButton.click();
        await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    });

});