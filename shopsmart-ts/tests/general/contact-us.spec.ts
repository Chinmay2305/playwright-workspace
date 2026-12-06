import { test, expect } from '../fixtures';

test.describe('General - Contact Us', () => {

    test('TC06 - Submit the Contact Us form with an attachment', async ({ page, homePage, contactUsPage }) => {
        await homePage.goto();
        await expect(homePage.slider).toBeVisible();

        await homePage.header.goToContactUs();
        await expect(contactUsPage.heading).toBeVisible();

        await contactUsPage.fillAndSubmit({
            name: 'QA Tester',
            email: 'qa.tester@example.com',
            subject: 'Portfolio automation check',
            message: 'This message was submitted by a Playwright test.',
        });
        await expect(contactUsPage.successMessage).toContainText('Success! Your details have been submitted successfully.');

        await contactUsPage.homeButton.click();
        await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    });

});