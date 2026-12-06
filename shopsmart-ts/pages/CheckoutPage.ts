import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { TestUser } from '../test-data/testUser';

export class CheckoutPage {
    readonly page: Page;
    readonly header: Header;

    readonly addressHeading: Locator;
    readonly reviewHeading: Locator;
    readonly reviewSection: Locator;
    readonly deliveryAddress: Locator;
    readonly billingAddress: Locator;
    readonly commentBox: Locator;
    readonly placeOrderLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);

        this.addressHeading = page.getByRole('heading', { name: 'Address Details' });
        this.reviewHeading = page.getByRole('heading', { name: 'Review Your Order' });
        this.reviewSection = page.locator('#cart_items');
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.commentBox = page.locator('textarea[name="message"]');
        this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
    }

    /** Verifies delivery AND billing address show the user's registered details. */
    async expectAddress(user: TestUser): Promise<void> {
        const expected = [
            `${user.firstName} ${user.lastName}`,
            user.company,
            user.address,
            user.address2 ?? '',
            `${user.city} ${user.state} ${user.zipcode}`,
            user.country,
            user.mobileNumber,
        ].filter(Boolean);

        for (const block of [this.deliveryAddress, this.billingAddress]) {
            for (const text of expected) {
                await expect(block).toContainText(text);
            }
        }
    }

    async placeOrder(comment: string): Promise<void> {
        await this.commentBox.fill(comment);
        await this.placeOrderLink.click();
    }
}