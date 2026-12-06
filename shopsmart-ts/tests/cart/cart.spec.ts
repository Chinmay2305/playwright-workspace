import { test, expect } from '../fixtures';
import { toNumber } from '../../utils/helpers';

test.describe('Cart - Add, Quantity, Remove and Persistence', () => {

    test('TC12 - Add two products to the cart', async ({ productsPage, cartPage }) => {
        await productsPage.goto();

        const first = await productsPage.productInfo(0);
        await productsPage.addToCart(0);
        await productsPage.cartModal.continueShopping();

        const second = await productsPage.productInfo(1);
        await productsPage.addToCart(1);
        await productsPage.cartModal.viewCart();

        await expect(cartPage.rows).toHaveCount(2);
        const products = [first, second];
        for (let i = 0; i < products.length; i++) {
            await expect(cartPage.name(i)).toHaveText(products[i].name);
            await expect(cartPage.price(i)).toHaveText(products[i].price);
            await expect(cartPage.quantity(i)).toHaveText('1');
            await expect(cartPage.total(i)).toHaveText(products[i].price);
        }
    });

    test('TC13 - Verify product quantity in the cart', async ({ productsPage, productDetailsPage, cartPage }) => {
        await productsPage.goto();
        const product = await productsPage.productInfo(0);
        await productsPage.viewProduct(0);

        await productDetailsPage.addToCart(4);
        await productDetailsPage.cartModal.viewCart();

        await expect(cartPage.rows).toHaveCount(1);
        await expect(cartPage.name(0)).toHaveText(product.name);
        await expect(cartPage.quantity(0)).toHaveText('4');

        const total = toNumber(await cartPage.total(0).innerText());
        expect(total).toBe(toNumber(product.price) * 4);
    });

    test('TC17 - Remove a product from the cart', async ({ page, productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCart(0);
    await productsPage.cartModal.viewCart();
    await expect(cartPage.rows).toHaveCount(1);

    await cartPage.removeItem(0);
    await expect(cartPage.rows).toHaveCount(0);

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(cartPage.emptyMessage).toBeVisible();
});

    test('TC20 - Search products and verify the cart is kept after login', async ({ productsPage, cartPage, loginPage, registeredUser }) => {
        await productsPage.goto();
        await productsPage.search('Dress');
        await expect(productsPage.searchedHeading).toBeVisible();

        const count = Math.min(await productsPage.cards.count(), 3);
        expect(count).toBeGreaterThan(0);

        const names: string[] = [];
        for (let i = 0; i < count; i++) {
            names.push((await productsPage.productInfo(i)).name);
            await productsPage.addToCart(i);
            await productsPage.cartModal.continueShopping();
        }

        await productsPage.header.goToCart();
        await expect(cartPage.rows).toHaveCount(count);

        await cartPage.header.goToSignupLogin();
        await loginPage.login(registeredUser.email, registeredUser.password);
        await expect(loginPage.header.loggedInAs(registeredUser.name)).toBeVisible();

        await loginPage.header.goToCart();
        await expect(cartPage.rows).toHaveCount(count);
        for (const name of names) {
            await expect(cartPage.cartTable).toContainText(name);
        }
    });

    test('TC22 - Add a product to the cart from Recommended Items', async ({ homePage, cartPage }) => {
        await homePage.goto();

        const name = await homePage.addRecommendedItemToCart();
        await homePage.cartModal.viewCart();

        await expect(cartPage.rows).toHaveCount(1);
        await expect(cartPage.name(0)).toHaveText(name);
    });

});