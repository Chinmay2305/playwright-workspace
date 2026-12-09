import { test, expect } from '@playwright/test';

test.describe('Brands API Tests', () => {

    test('API 3 - Get all brands list', async ({ request }) => {

        const response = await request.get('/api/brandsList');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.brands).toBeInstanceOf(Array);
        expect(responseBody.brands.length).toBeGreaterThan(0);
    });

    test('API 4 - PUT to all brands list should not be supported', async ({ request }) => {

        const response = await request.put('/api/brandsList');

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(405);
        expect(responseBody.message).toBe('This request method is not supported.');
    });

});