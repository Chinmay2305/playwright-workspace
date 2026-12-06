import { Page, Locator, Request, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { CartModal } from '../components/CartModal';
import { gotoWithRetry } from '../utils/helpers';

export interface ProductInfo {
    name: string;
    price: string;
}

export class ProductsPage {
    readonly page: Page;
    readonly header: Header;
    readonly cartModal: CartModal;

    readonly allProductsHeading: Locator;
    readonly searchedHeading: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly cards: Locator;
    readonly categories: Locator;
    readonly brands: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.cartModal = new CartModal(page);

        this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
        this.searchedHeading = page.getByRole('heading', { name: 'Searched Products' });
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.cards = page.locator('.features_items .product-image-wrapper');
        this.categories = page.locator('.category-products');
        this.brands = page.locator('.brands-name');
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, '/products');
    }

    async search(term: string): Promise<void> {
        await this.searchInput.fill(term);
        await this.searchButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async productInfo(index: number): Promise<ProductInfo> {
        const info = this.cards.nth(index).locator('.productinfo');
        return {
            name: (await info.locator('p').innerText()).trim(),
            price: (await info.locator('h2').innerText()).trim(),
        };
    }

    async addToCart(index: number): Promise<void> {
        const card = this.cards.nth(index);
        const addButton = card.locator('.product-overlay .add-to-cart');
        const modal = this.page.locator('#cartModal');

        let requestSent = false;
        const onRequest = (request: Request) => {
            if (request.url().includes('add_to_cart')) requestSent = true;
        };
        this.page.on('request', onRequest);

        try {
            await card.scrollIntoViewIfNeeded();
            for (let attempt = 1; attempt <= 3; attempt++) {
                await card.hover(); // the "Add to cart" overlay only appears on hover
                await addButton.click();
                try {
                    await modal.waitFor({ state: 'visible', timeout: 45_000 });
                    return;
                } catch (error) {
                    // If a request already went out the server is just slow, and clicking again
                    // would add the product twice. Only click again when nothing was sent.
                    if (requestSent || attempt === 3) throw error;
                }
            }
        } finally {
            this.page.off('request', onRequest);
        }
    }

    async viewProduct(index: number): Promise<void> {
        await this.cards.nth(index).locator('a[href^="/product_details/"]').click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectCategory(parent: 'Women' | 'Men' | 'Kids', child: string): Promise<void> {
        const header = this.categories.locator(`a[href="#${parent}"]`);
        const panel = this.page.locator(`#${parent}`);
        const link = panel.getByRole('link', { name: child });

        await expect(async () => {
            // Bootstrap marks an open panel "in" and an animating one "collapsing".
            // Clicking the header again at that point would close it, so only click when it is closed.
            const cssClass = (await panel.getAttribute('class')) ?? '';
            if (!/\b(in|collapsing)\b/.test(cssClass)) {
                await header.click();
            }
            await expect(link).toBeVisible({ timeout: 5_000 });
        }).toPass({ timeout: 60_000 });

        await link.click();
    }

    categoryHeading(text: string): Locator {
        return this.page.getByRole('heading', { name: text });
    }

    async selectBrand(brand: string): Promise<void> {
        await this.brands.getByRole('link', { name: new RegExp(brand) }).click();
    }

    brandHeading(brand: string): Locator {
        return this.page.getByRole('heading', { name: `Brand - ${brand} Products` });
    }
}