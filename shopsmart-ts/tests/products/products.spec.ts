import { test, expect } from '../fixtures';

test.describe('Products - Listing, Details, Search and Reviews', () => {

    test('TC08 - Verify all products and the product detail page', async ({ page, homePage, productsPage, productDetailsPage }) => {
        await homePage.goto();
        await homePage.header.goToProducts();

        await expect(page).toHaveURL(/\/products/);
        await expect(productsPage.allProductsHeading).toBeVisible();
        await expect(productsPage.cards.first()).toBeVisible();

        await productsPage.viewProduct(0);
        await expect(page).toHaveURL(/\/product_details\/\d+/);
        await expect(productDetailsPage.name).toBeVisible();
        for (const label of ['Category:', 'Availability:', 'Condition:', 'Brand:', 'Rs.']) {
            await expect(productDetailsPage.info).toContainText(label);
        }
    });

    test('TC09 - Search for a product', async ({ page, productsPage }) => {
        await productsPage.goto();
        await expect(page).toHaveURL(/\/products/);

        await productsPage.search('Blue Top');
        await expect(productsPage.searchedHeading).toBeVisible();
        await expect(productsPage.cards).not.toHaveCount(0);
        await expect(productsPage.cards.filter({ hasText: 'Blue Top' }).first()).toBeVisible();
    });

    test('TC21 - Add a review on a product', async ({ productsPage, productDetailsPage }) => {
        await productsPage.goto();
        await productsPage.viewProduct(0);

        await expect(productDetailsPage.reviewHeading).toBeVisible();
        await productDetailsPage.submitReview(
            'QA Tester',
            'qa.tester@example.com',
            'Great quality product. Reviewed by an automated Playwright test.'
        );
        await expect(productDetailsPage.reviewSuccess).toBeVisible();
    });

});