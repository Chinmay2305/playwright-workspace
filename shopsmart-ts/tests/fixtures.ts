import { test as base, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentsPage';
import { ContactUsPage } from '../pages/ContactUsPage';

import { buildUser, TestUser } from '../test-data/testUser';
import { createUserViaApi, deleteUserViaApi } from '../utils/api';

// automationexercise.com is full of ads that slow pages down and cover buttons.
const BLOCKED_HOSTS = [
    'googlesyndication.com',
    'doubleclick.net',
    'googleadservices.com',
    'adservice.google.com',
    'googletagmanager.com',
    'google-analytics.com',
    'fundingchoicesmessages.google.com',
    'adsystem.com',
];

type PageObjects = {
    homePage: HomePage;
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
    productsPage: ProductsPage;
    productDetailsPage: ProductDetailsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    paymentPage: PaymentPage;
    contactUsPage: ContactUsPage;
};

type TestData = {
    /** A fresh account created through the API before the test and deleted afterwards. */
    registeredUser: TestUser;
};

export const test = base.extend<PageObjects & TestData>({
    page: async ({ page }, use) => {
        await page.route(
            (url) => BLOCKED_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)),
            (route) => route.abort()
        );
        if (!process.env.DEMO) {
    await page.route('**/*', (route) => {
        const type = route.request().resourceType();
        return type === 'image' || type === 'font' ? route.abort() : route.fallback();
    });
}
        await use(page);
    },

    homePage: async ({ page }, use) => { await use(new HomePage(page)); },
    loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
    registrationPage: async ({ page }, use) => { await use(new RegistrationPage(page)); },
    productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
    productDetailsPage: async ({ page }, use) => { await use(new ProductDetailsPage(page)); },
    cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
    checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
    paymentPage: async ({ page }, use) => { await use(new PaymentPage(page)); },
    contactUsPage: async ({ page }, use) => { await use(new ContactUsPage(page)); },

    registeredUser: async ({ playwright, baseURL }, use) => {
        const user = buildUser();
        const api = await playwright.request.newContext({
            baseURL: baseURL ?? 'https://automationexercise.com',
        });
        await createUserViaApi(api, user);
        await use(user);
        await deleteUserViaApi(api, user);
        await api.dispose();
    },
});

export { expect };