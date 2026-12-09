import { expect } from '@wdio/globals';
import ForgotPasswordPage from '../../pageobjects/forgot_password.page';


describe('Forgot Password tests', () => {

  it('should display an error message when email field is empty', async () => {

    // Open the Forgot Password page
        await ForgotPasswordPage.open();
    
        //  Leave the email field empty
        await ForgotPasswordPage.emailField.setValue('');

        // Click the "Retrieve Password" button
        await ForgotPasswordPage.retrievePasswordButton.click();

        // Verify that the error message is displayed
        await expect(ForgotPasswordPage.flashMessage).toHaveText(
            expect.stringContaining("Please enter a valid email address")
        );
  });
});