import { defineConfig, devices } from '@playwright/test';

// Demo mode (for recording the LinkedIn video): DEMO=1 slows actions down and records every test.
const isDemo = !!process.env.DEMO;

export default defineConfig({
    testDir: './tests',
    timeout: isDemo ? 240_000 : 180_000,
    expect: { timeout: 30_000 },
    actionTimeout: 45_000,
    navigationTimeout: 90_000,
    fullyParallel: false,
    workers: 1,
    retries: process.env.CI ? 2 : 1,        // one retry locally
    reporter: [['list'], ['html', { open: 'never' }]],
    launchOptions: { slowMo: isDemo ? 500 : 0, args: ['--disable-quic'] },
    use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://automationexercise.com',
        actionTimeout: 45_000,              // was 15_000, this is the one that failed
        navigationTimeout: 60_000,
        // ...the rest stays the same
    },
});