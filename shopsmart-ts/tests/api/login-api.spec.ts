import { test, expect } from '@playwright/test';
import { buildUser } from '../../test-data/testUser';
import { createUserViaApi, deleteUserViaApi } from '../../utils/api';

test.describe('Login Verification API Tests', () => {

    test('API 7 - Verify login with valid credentials', async ({ request }) => {

        const user = buildUser();

        await createUserViaApi(request, user);

        try {
            const response = await request.post('/api/verifyLogin', {
                form: {
                    email: user.email,
                    password: user.password
                }
            });

            expect(response.status()).toBe(200);

            const responseBody = await response.json();

            expect(responseBody.responseCode).toBe(200);
            expect(responseBody.message).toBe('User exists!');

        } finally {
            await deleteUserViaApi(request, user);
        }
    });

    test('API 8 - Verify login without email parameter', async ({ request }) => {

        const response = await request.post('/api/verifyLogin', {
            form: {
                password: 'Test@12345'
            }
        });

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toBe(
            'Bad request, email or password parameter is missing in POST request.'
        );
    });

    test('API 9 - DELETE to verify login should not be supported', async ({ request }) => {

        const response = await request.delete('/api/verifyLogin');

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(405);
        expect(responseBody.message).toBe('This request method is not supported.');
    });

    test('API 10 - Verify login with invalid credentials', async ({ request }) => {

        const response = await request.post('/api/verifyLogin', {
            form: {
                email: 'nonexistent.qa.user@example.com',
                password: 'WrongPassword@123'
            }
        });

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(404);
        expect(responseBody.message).toBe('User not found!');
    });

});