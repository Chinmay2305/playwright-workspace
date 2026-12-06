import { APIRequestContext } from '@playwright/test';
import { TestUser } from '../test-data/testUser';

/** Creates an account through the site's public API (much faster than the UI). */
export async function createUserViaApi(api: APIRequestContext, user: TestUser): Promise<void> {
    const form = {
        name: user.name,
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
        mobile_number: user.mobileNumber,
    };

    const attempts = 5;
    let lastError = 'unknown error';
    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            // maxRetries re-sends automatically when the server resets the connection (ECONNRESET)
            const response = await api.post('/api/createAccount', { form, timeout: 60_000, maxRetries: 3 });
            const text = await response.text();
            if (text.trimStart().startsWith('{')) {
                const body = JSON.parse(text);
                if (body.responseCode === 201) return;
                throw new Error(`createAccount rejected: ${text}`); // a real API answer: do not retry
            }
            lastError = `HTTP ${response.status()} returned HTML instead of JSON`;
        } catch (error) {
            if (error instanceof Error && error.message.startsWith('createAccount rejected')) throw error;
            lastError = String(error);
        }
        await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
    }
    throw new Error(`createAccount failed after ${attempts} attempts: ${lastError}`);
}

export async function deleteUserViaApi(api: APIRequestContext, user: TestUser): Promise<void> {
    try {
        await api.delete('/api/deleteAccount', {
            form: { email: user.email, password: user.password },
            timeout: 60_000,
        });
    } catch {
        // best-effort cleanup: a failed delete must not fail the test
    }
}