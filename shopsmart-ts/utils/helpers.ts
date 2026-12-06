import { Page } from '@playwright/test';

/** "Rs. 1,500" -> 1500 */
export function toNumber(text: string): number {
    return Number(text.replace(/[^\d]/g, ''));
}

/** page.goto that retries on network errors (DNS/QUIC blips, slow server). */
export async function gotoWithRetry(page: Page, url: string, attempts = 4): Promise<void> {
    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            await page.goto(url, { waitUntil: 'domcontentloaded' });
            return;
        } catch (error) {
            if (attempt === attempts) throw error;
            await page.waitForTimeout(5_000 * attempt);
        }
    }
}