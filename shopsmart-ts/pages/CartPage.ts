import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { gotoWithRetry } from '../utils/helpers';

export class CartPage {
    readonly page: Page;
    readonly header: Header;
    readonly footer: Footer;

    readonly cartTable: Locator;
    readonly rows: Locator;
    readonly emptyMessage: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly checkoutModalRegisterLogin: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.footer = new Footer(page);

        this.cartTable = page.locator('#cart_info_table');
        this.rows = page.locator('#cart_info_table tbody tr');
        this.emptyMessage = page.getByText('Cart is empty!');
        this.proceedToCheckoutButton = page.locator('.check_out');
        this.checkoutModalRegisterLogin = page
            .locator('#checkoutModal')
            .getByRole('link', { name: 'Register / Login' });
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, '/view_cart');
    }

    name(index: number): Locator {
        return this.rows.nth(index).locator('.cart_description h4 a');
    }

    price(index: number): Locator {
        return this.rows.nth(index).locator('.cart_price p');
    }

    quantity(index: number): Locator {
        return this.rows.nth(index).locator('.cart_quantity button');
    }

    total(index: number): Locator {
        return this.rows.nth(index).locator('.cart_total_price');
    }

    async removeItem(index: number): Promise<void> {
        await this.rows.nth(index).locator('.cart_quantity_delete').click();
    }

    async proceedToCheckout(): Promise<void> {
        await this.proceedToCheckoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}