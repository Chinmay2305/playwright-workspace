import { test, expect } from '@playwright/test';

test.describe('Search API Tests', () => {

    test('API 5 - Search products using a valid search term', async ({ request }) => {

        const response = await request.post('/api/searchProduct', {
            form: {
                search_product: 'top'
            }
        });

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.products).toBeInstanceOf(Array);
        expect(responseBody.products.length).toBeGreaterThan(0);
    });

    test('API 6 - Search products without search_product parameter', async ({ request }) => {

        const response = await request.post('/api/searchProduct');

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toBe(
            'Bad request, search_product parameter is missing in POST request.'
        );
    });

});