import { Page, Locator } from '@playwright/test';

export class Footer {
    private readonly footer: Locator;
    readonly subscriptionHeading: Locator;
    readonly emailInput: Locator;
    readonly subscribeButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.footer = page.locator('footer').first();
        this.subscriptionHeading = page.getByRole('heading', { name: 'Subscription' });
        this.emailInput = page.locator('#susbscribe_email'); // (sic) the site's id has a typo
        this.subscribeButton = page.locator('#subscribe');
        this.successMessage = page.getByText('You have been successfully subscribed!');
    }

    async scrollIntoView(): Promise<void> {
        await this.footer.scrollIntoViewIfNeeded();
    }

    async subscribe(email: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.subscribeButton.click();
    }
}