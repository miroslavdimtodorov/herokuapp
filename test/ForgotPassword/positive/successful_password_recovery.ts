import { expect } from '@wdio/globals'
import ForgotPasswordPage from '../../pageobjects/forgot_password.page';


describe('Forgot password page', () => {

    it('should successfully send password recovery email', async () => {
        const email = 'test@test.com';

        // Open the Forgot Password page
        await ForgotPasswordPage.open();

        // Enter email and click Retrieve password
        await ForgotPasswordPage.retrievePassword(email);

        // Print the page source to inspect the success message
        console.log(await browser.getPageSource());

        // Print the page source to inspect the success message
        console.log(await browser.getPageSource());

        // Verify that the success message is displayed
        await expect(ForgotPasswordPage.flashMessage).toHaveText(
            expect.stringContaining("Your e-mail's been sent!")
        );

    });
});