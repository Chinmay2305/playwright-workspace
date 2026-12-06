import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';

export interface PaymentCard {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
}

export class PaymentPage {
    readonly page: Page;
    readonly header: Header;

    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly payButton: Locator;

    readonly orderPlaced: Locator;
    readonly successMessage: Locator;
    readonly downloadInvoice: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);

        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvc = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.payButton = page.locator('[data-qa="pay-button"]');

        this.orderPlaced = page.locator('[data-qa="order-placed"]');
        this.successMessage = page.getByText('Congratulations! Your order has been confirmed!');
        this.downloadInvoice = page.getByRole('link', { name: 'Download Invoice' });
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async pay(card: PaymentCard): Promise<void> {
        await this.nameOnCard.fill(card.nameOnCard);
        await this.cardNumber.fill(card.cardNumber);
        await this.cvc.fill(card.cvc);
        await this.expiryMonth.fill(card.expiryMonth);
        await this.expiryYear.fill(card.expiryYear);
        await this.payButton.click();
    }
}