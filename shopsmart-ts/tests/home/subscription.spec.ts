import { test, expect } from '../fixtures';

test.describe('Home - Newsletter Subscription', () => {

    test('TC10 - Verify subscription on the home page', async ({ homePage }) => {
        await homePage.goto();

        await homePage.footer.scrollIntoView();
        await expect(homePage.footer.subscriptionHeading).toBeVisible();

        await homePage.footer.subscribe(`subscriber.${Date.now()}@example.com`);
        await expect(homePage.footer.successMessage).toBeVisible();
    });

    test('TC11 - Verify subscription on the cart page', async ({ cartPage }) => {
        await cartPage.goto();

        await cartPage.footer.scrollIntoView();
        await expect(cartPage.footer.subscriptionHeading).toBeVisible();

        await cartPage.footer.subscribe(`subscriber.${Date.now()}@example.com`);
        await expect(cartPage.footer.successMessage).toBeVisible();
    });

});