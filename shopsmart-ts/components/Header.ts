import { Page, Locator } from '@playwright/test';

export class Header {
    private readonly page: Page;
    private readonly nav: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nav = page.locator('.shop-menu');
    }

    private link(href: string): Locator {
        return this.nav.locator(`a[href="${href}"]`);
    }

    /** Clicks a nav link, then waits until the new page's scripts have run. */
    private async open(href: string): Promise<void> {
        await this.link(href).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    loggedInAs(name: string): Locator {
        return this.nav.getByText(`Logged in as ${name}`);
    }

    async goToProducts(): Promise<void> { await this.open('/products'); }
    async goToCart(): Promise<void> { await this.open('/view_cart'); }
    async goToSignupLogin(): Promise<void> { await this.open('/login'); }
    async goToContactUs(): Promise<void> { await this.open('/contact_us'); }
    async goToTestCases(): Promise<void> { await this.open('/test_cases'); }
    async logout(): Promise<void> { await this.open('/logout'); }
    async deleteAccount(): Promise<void> { await this.open('/delete_account'); }
}