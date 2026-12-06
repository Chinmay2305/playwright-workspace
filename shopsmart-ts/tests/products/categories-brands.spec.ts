import { test, expect } from '../fixtures';

test.describe('Products - Categories and Brands', () => {

    test('TC18 - View category products', async ({ productsPage }) => {
        await productsPage.goto();
        await expect(productsPage.categories).toBeVisible();

        await productsPage.selectCategory('Women', 'Dress');
        await expect(productsPage.categoryHeading('Women - Dress Products')).toBeVisible();

        await productsPage.selectCategory('Men', 'Tshirts');
        await expect(productsPage.categoryHeading('Men - Tshirts Products')).toBeVisible();
    });

    test('TC19 - View and browse brand products', async ({ page, productsPage }) => {
        await productsPage.goto();
        await expect(productsPage.brands).toBeVisible();

        await productsPage.selectBrand('Polo');
        await expect(page).toHaveURL(/\/brand_products\//);
        await expect(productsPage.brandHeading('Polo')).toBeVisible();
        await expect(productsPage.cards.first()).toBeVisible();

        await productsPage.selectBrand('H&M');
        await expect(productsPage.brandHeading('H&M')).toBeVisible();
        await expect(productsPage.cards.first()).toBeVisible();
    });

});