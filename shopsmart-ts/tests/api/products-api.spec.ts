import { test, expect } from '@playwright/test';

test.describe('Products API Tests', () => {

    test('API 1 - Get all products list', async ({ request }) => {

        const response = await request.get('/api/productsList');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.products).toBeInstanceOf(Array);
        expect(responseBody.products.length).toBeGreaterThan(0);
    });

    
test('API 2 - POST to all products list should not be supported', async ({ request }) => {

    const response = await request.post('/api/productsList');

    console.log('HTTP Status:', response.status());
    console.log('Content-Type:', response.headers()['content-type']);

    const responseBody = await response.text();

    console.log('Response Body:', responseBody);
});
});