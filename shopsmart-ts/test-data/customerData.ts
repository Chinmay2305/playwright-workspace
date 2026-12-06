
export interface RegistrationCustomer {
    title: string;
    name: string;
    email: string;
    password: string;
    day: string;
    month: string;
    year: string;
    newsletter: boolean;
    specialOffers: boolean;

    firstName: string;
    lastName: string;
    company: string;
    address: string;
    address2?: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}

export const registrationCustomer: RegistrationCustomer = {
    title: 'Mr.',
    name: 'ShopSmart Tester',
    email: `shopsmart.${Date.now()}@example.com`,
    password: 'Test@12345',

    day: '23',
    month: '5',
    year: '1987',

    newsletter: true,
    specialOffers: false,

    firstName: 'ShopSmart',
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

export const loginCustomer = {
    name: process.env.SHOPSMART_NAME ?? '',
    email: process.env.SHOPSMART_EMAIL ?? '',
    password: process.env.SHOPSMART_PASSWORD ?? '',
};

export interface Customer {
    name: string;
    email: string;
    password: string;
    age: number;
    subscribed: boolean;
}

export const customer: Customer = {
    name: 'ShopSmart Tester',
    email: 'shopsmart@example.com',
    password: 'Test@12345',
    age: 39,
    subscribed: true,
};
