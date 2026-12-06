import { Page, Locator } from '@playwright/test';
import { Header } from '../components/Header';
import { RegistrationCustomer } from '../test-data/customerData';
import { TestUser } from '../test-data/testUser';

export class RegistrationPage {

    readonly page: Page;
    readonly header: Header;

    // Initial signup
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;

    // Account information
    readonly accountInfoHeading: Locator;
    readonly titleMr: Locator;
    readonly titleMrs: Locator;
    readonly passwordInput: Locator;
    readonly dayDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;
    readonly newsletterCheckbox: Locator;
    readonly specialOffersCheckbox: Locator;

    // Address information
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly address2Input: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileInput: Locator;

    readonly createAccountButton: Locator;

    // Confirmation pages
    readonly accountCreated: Locator;
    readonly accountDeleted: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);

        // Initial signup
        this.nameInput = page.locator('[data-qa="signup-name"]');
        this.emailInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');

        // Account information
        this.accountInfoHeading = page.getByText('Enter Account Information', { exact: true });
        this.titleMr = page.locator('#id_gender1');
        this.titleMrs = page.locator('#id_gender2');
        this.passwordInput = page.locator('#password');
        this.dayDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');
        this.newsletterCheckbox = page.locator('#newsletter');
        this.specialOffersCheckbox = page.locator('#optin');

        // Address information
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.addressInput = page.locator('#address1');
        this.address2Input = page.locator('#address2');
        this.countryDropdown = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileInput = page.locator('#mobile_number');

        this.createAccountButton = page.locator('[data-qa="create-account"]');

        // Confirmation pages
        this.accountCreated = page.locator('[data-qa="account-created"]');
        this.accountDeleted = page.locator('[data-qa="account-deleted"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async signup(name: string, email: string): Promise<void> {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    async fillAccountInformation(customer: RegistrationCustomer): Promise<void> {
        if (customer.title === 'Mr.') {
            await this.titleMr.check();
        } else {
            await this.titleMrs.check();
        }

        await this.passwordInput.fill(customer.password);

        await this.dayDropdown.selectOption(customer.day);
        await this.monthDropdown.selectOption(customer.month);
        await this.yearDropdown.selectOption(customer.year);

        await this.newsletterCheckbox.setChecked(customer.newsletter);
        await this.specialOffersCheckbox.setChecked(customer.specialOffers);

        await this.firstNameInput.fill(customer.firstName);
        await this.lastNameInput.fill(customer.lastName);
        await this.companyInput.fill(customer.company);
        await this.addressInput.fill(customer.address);

        if (customer.address2) {
            await this.address2Input.fill(customer.address2);
        }

        await this.countryDropdown.selectOption({
            label: customer.country
        });

        await this.stateInput.fill(customer.state);
        await this.cityInput.fill(customer.city);
        await this.zipcodeInput.fill(customer.zipcode);
        await this.mobileInput.fill(customer.mobileNumber);

        await this.createAccountButton.click();
    }

    /** Signup form + account information form in one go (must be on the /login page). */
    async registerNewUser(user: TestUser): Promise<void> {
        await this.signup(user.name, user.email);
        await this.accountInfoHeading.waitFor();
        await this.fillAccountInformation(user);
    }
}