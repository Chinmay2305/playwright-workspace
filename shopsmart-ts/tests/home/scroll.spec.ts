import { test, expect } from '../fixtures';

test.describe('Home - Scroll Up and Scroll Down', () => {

    test('TC25 - Scroll down, then scroll up using the arrow button', async ({ homePage }) => {
        await homePage.goto();

        await homePage.footer.scrollIntoView();
        await expect(homePage.footer.subscriptionHeading).toBeInViewport();

        await homePage.scrollUpArrow.click();
        await expect(homePage.heroHeading).toBeInViewport();
    });

    test('TC26 - Scroll down, then scroll up without the arrow button', async ({ homePage }) => {
        await homePage.goto();

        await homePage.footer.scrollIntoView();
        await expect(homePage.footer.subscriptionHeading).toBeInViewport();

        await homePage.scrollToTop();
        await expect(homePage.heroHeading).toBeInViewport();
    });

});