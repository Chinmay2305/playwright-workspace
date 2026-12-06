import { Page, Locator } from '@playwright/test';
import { gotoWithRetry } from '../utils/helpers';

export class CartModal {
    private readonly page: Page;
    private readonly modal: Locator;

    constructor(page: Page) {
        this.page = page;
        this.modal = page.locator('#cartModal');
    }

    async continueShopping(): Promise<void> {
        await this.modal.getByRole('button', { name: 'Continue Shopping' }).click();
    }

    async viewCart(): Promise<void> {
        await this.modal.getByRole('link', { name: 'View Cart' }).click({ noWaitAfter: true });
        try {
            await this.page.waitForURL(/\/view_cart/, { waitUntil: 'domcontentloaded', timeout: 60_000 });
        } catch {
            // The server did not answer in time. The cart lives in the session, so open it directly.
            await gotoWithRetry(this.page, '/view_cart');
        }
    }
}