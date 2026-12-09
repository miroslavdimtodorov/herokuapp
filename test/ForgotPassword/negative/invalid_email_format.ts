import { expect } from '@wdio/globals';
import ForgotPasswordPage from '../../pageobjects/forgot_password.page';


describe('Forgot Password tests', () => {

  it('should display an error message when email is in invalid format', async () => {

    // Open the Forgot Password page
        await ForgotPasswordPage.open();
    
        //  Enter an email address in invalid format
        await ForgotPasswordPage.emailField.setValue('test@');

        // Click the "Retrieve Password" button
        await ForgotPasswordPage.retrievePasswordButton.click();

        // Verify that the error message is displayed
        await expect(ForgotPasswordPage.flashMessage).toHaveText(
            expect.stringContaining("Please enter a valid email address")
        );
  });
});