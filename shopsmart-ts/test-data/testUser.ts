import { randomUUID } from 'node:crypto';
import { RegistrationCustomer } from './customerData';

export interface TestUser extends RegistrationCustomer {
    email: string;
}

/** Builds a brand-new unique user so tests never depend on pre-existing accounts. */
export function buildUser(): TestUser {
    const id = randomUUID().slice(0, 8);
    return {
        title: 'Mr.',
        name: `QA Tester ${id}`,
        email: `qa.${id}.${Date.now()}@example.com`,
        password: 'Test@12345',
        day: '23',
        month: '5',
        year: '1987',
        newsletter: true,
        specialOffers: false,
        firstName: 'QA',
        lastName: 'Tester',
        company: 'ShopSmart QA',
        address: '221-B Baker Street',
        address2: 'Marylebone',
        country: 'India',
        state: 'Gujarat',
        city: 'Vadodara',
        zipcode: '390001',
        mobileNumber: '9999999999',
    };
}

export const paymentCard = {
    nameOnCard: 'QA Tester',
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2030',
};