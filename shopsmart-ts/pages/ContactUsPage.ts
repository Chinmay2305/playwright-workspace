import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';

export interface ContactMessage {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export class ContactUsPage {
    readonly page: Page;
    readonly header: Header;

    readonly heading: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;
    readonly fileInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    readonly homeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);

        this.heading = page.getByRole('heading', { name: 'Get In Touch' });
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.fileInput = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');
        this.successMessage = page.locator('.status.alert-success');
        this.homeButton = page.locator('a.btn-success', { hasText: 'Home' });
    }

    async fillAndSubmit(data: ContactMessage): Promise<void> {
        await this.nameInput.fill(data.name);
        await this.emailInput.fill(data.email);
        await this.subjectInput.fill(data.subject);
        await this.messageInput.fill(data.message);
        await this.fileInput.setInputFiles({
            name: 'sample.txt',
            mimeType: 'text/plain',
            buffer: Buffer.from('Sample attachment uploaded by Playwright.'),
        });
        this.page.once('dialog', (dialog) => dialog.accept()); // the site shows a confirm() popup
        await this.submitButton.click();
    }
}