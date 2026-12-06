import { test, expect } from '../fixtures';

test.describe('General - Test Cases page', () => {

    test('TC07 - Navigate to the Test Cases page', async ({ page, homePage }) => {
        await homePage.goto();
        await expect(homePage.slider).toBeVisible();

        await homePage.header.goToTestCases();
        await expect(page).toHaveURL(/\/test_cases/);
        await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();
    });

});