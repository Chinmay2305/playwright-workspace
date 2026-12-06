import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';
import { gotoWithRetry } from '../utils/helpers';

export class LoginPage {
    readonly page: Page;
    readonly header: Header;

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loginHeading: Locator;
    readonly signupHeading: Locator;
    readonly loginError: Locator;
    readonly signupError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);

        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
        this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });
        this.loginError = page.getByText('Your email or password is incorrect!');
        this.signupError = page.getByText('Email Address already exist!');
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, '/login');
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}