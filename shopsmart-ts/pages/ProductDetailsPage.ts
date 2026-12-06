import { Page, Locator, Request } from '@playwright/test';
import { Header } from '../components/Header';
import { CartModal } from '../components/CartModal';

export class ProductDetailsPage {
    readonly page: Page;
    readonly header: Header;
    readonly cartModal: CartModal;

    readonly info: Locator;
    readonly name: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton: Locator;

    readonly reviewHeading: Locator;
    readonly reviewName: Locator;
    readonly reviewEmail: Locator;
    readonly reviewText: Locator;
    readonly reviewSubmit: Locator;
    readonly reviewSuccess: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.cartModal = new CartModal(page);

        this.info = page.locator('.product-information');
        this.name = this.info.locator('h2');
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.locator('button.cart');

        this.reviewHeading = page.getByText('Write Your Review');
        this.reviewName = page.locator('#name');
        this.reviewEmail = page.locator('#email');
        this.reviewText = page.locator('#review');
        this.reviewSubmit = page.locator('#button-review');
        this.reviewSuccess = page.getByText('Thank you for your review.');
    }

    async addToCart(quantity?: number): Promise<void> {
        if (quantity !== undefined) {
            await this.quantityInput.fill(String(quantity));
        }

        const modal = this.page.locator('#cartModal');
        let requestSent = false;
        const onRequest = (request: Request) => {
            if (request.method() === 'POST') requestSent = true;
        };
        this.page.on('request', onRequest);

        try {
            for (let attempt = 1; attempt <= 3; attempt++) {
                await this.addToCartButton.click();
                try {
                    await modal.waitFor({ state: 'visible', timeout: 30_000 });
                    return;
                } catch (error) {
                    // If a request already went out, the server is just slow, and clicking
                    // again would add the product twice (quantity 8 instead of 4).
                    if (requestSent || attempt === 3) throw error;
                }
            }
        } finally {
            this.page.off('request', onRequest);
        }
    }

    async submitReview(name: string, email: string, review: string): Promise<void> {
        await this.reviewName.fill(name);
        await this.reviewEmail.fill(email);
        await this.reviewText.fill(review);
        await this.reviewSubmit.click();
    }
}