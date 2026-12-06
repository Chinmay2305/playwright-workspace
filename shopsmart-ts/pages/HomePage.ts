import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartModal } from '../components/CartModal';
import { gotoWithRetry } from '../utils/helpers';

export class HomePage {
    readonly page: Page;
    readonly header: Header;
    readonly footer: Footer;
    readonly cartModal: CartModal;

    readonly slider: Locator;
    readonly heroHeading: Locator;
    readonly scrollUpArrow: Locator;
    readonly recommendedHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.footer = new Footer(page);
        this.cartModal = new CartModal(page);

        this.slider = page.locator('#slider');
        this.heroHeading = page
            .locator('.carousel-inner .item.active')
            .getByRole('heading', { name: 'Full-Fledged practice website for Automation Engineers' });
        this.scrollUpArrow = page.locator('#scrollUp');
        this.recommendedHeading = page.getByRole('heading', { name: 'recommended items' });
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, '/');
    }

    async scrollToTop(): Promise<void> {
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

    /** Adds the first visible "recommended item" to the cart and returns its name. */
    async addRecommendedItemToCart(): Promise<string> {
        const item = this.page
            .locator('#recommended-item-carousel .item.active .productinfo')
            .first();
        await this.recommendedHeading.scrollIntoViewIfNeeded();
        await item.hover(); // hovering pauses the carousel so the item cannot rotate away
        const name = (await item.locator('p').innerText()).trim();
        await item.locator('.add-to-cart').click();
        return name;
    }
}