import { test, expect } from '@playwright/test';
import { buildUser } from '../../test-data/testUser';
import { createUserViaApi, deleteUserViaApi } from '../../utils/api';

test.describe('Account Management API Tests', () => {

    test('APIs 11-14 - Create, retrieve, update and delete an account', async ({ request }) => {

        const user = buildUser();

        // API 11 - Create account
        await createUserViaApi(request, user);

        try {

            // API 14 - Get user details by email
            const getResponse = await request.get('/api/getUserDetailByEmail', {
                params: {
                    email: user.email
                }
            });

            expect(getResponse.status()).toBe(200);

            const getResponseBody = await getResponse.json();

            expect(getResponseBody.responseCode).toBe(200);
            expect(getResponseBody.user.email).toBe(user.email);

            // API 13 - Update account
            const updatedName = `${user.name} Updated`;

            const updateResponse = await request.put('/api/updateAccount', {
                form: {
                    name: updatedName,
                    email: user.email,
                    password: user.password,
                    title: user.title.replace('.', ''),
                    birth_date: user.day,
                    birth_month: user.month,
                    birth_year: user.year,
                    firstname: user.firstName,
                    lastname: user.lastName,
                    company: user.company,
                    address1: user.address,
                    address2: user.address2 ?? '',
                    country: user.country,
                    zipcode: user.zipcode,
                    state: user.state,
                    city: user.city,
                    mobile_number: user.mobileNumber
                }
            });

            const updateResponseBody = await updateResponse.json();

            expect(updateResponseBody.responseCode).toBe(200);
            expect(updateResponseBody.message).toBe('User updated!');

            // Verify that the name was updated
            const updatedGetResponse = await request.get('/api/getUserDetailByEmail', {
                params: {
                    email: user.email
                }
            });

            const updatedGetResponseBody = await updatedGetResponse.json();

            expect(updatedGetResponseBody.user.name).toBe(updatedName);

            // API 12 - Delete account
            const deleteResponse = await request.delete('/api/deleteAccount', {
                form: {
                    email: user.email,
                    password: user.password
                }
            });

            const deleteResponseBody = await deleteResponse.json();

            expect(deleteResponseBody.responseCode).toBe(200);
            expect(deleteResponseBody.message).toBe('Account deleted!');

        } finally {
            // Best-effort cleanup if an earlier step fails
            await deleteUserViaApi(request, user);
        }
    });
});