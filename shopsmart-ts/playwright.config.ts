import { defineConfig, devices } from '@playwright/test';

// Demo mode (for recording the LinkedIn video): DEMO=1 slows actions down and records every test.
const isDemo = !!process.env.DEMO;

export default defineConfig({
    testDir: './tests',
    timeout: isDemo ? 240_000 : 180_000,
    expect: { timeout: 30_000 },
    fullyParallel: false,
    workers: 1,
    retries: process.env.CI ? 2 : 1, // one retry locally, two on CI
    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'results/junit.xml' }],
    ],
    use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://automationexercise.com',
        actionTimeout: 45_000,
        navigationTimeout: 90_000,
        screenshot: 'only-on-failure',
        video: isDemo ? 'on' : 'retain-on-failure',
        trace: 'retain-on-failure',
        launchOptions: {
            slowMo: isDemo ? 500 : 0,
            args: ['--disable-quic'],
        },
    },
});