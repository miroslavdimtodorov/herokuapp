import { expect } from '@wdio/globals';
import ForgotPasswordPage from '../../pageobjects/forgot_password.page';


describe('Forgot Password tests', () => {

  it('should handle a non-existent email address', async () => {

    // Open the Forgot Password page
        await ForgotPasswordPage.open();
    
        //  Enter a non-existent email address
        await ForgotPasswordPage.emailField.setValue('d@abv.bg');

        // Click the "Retrieve Password" button
        await ForgotPasswordPage.retrievePasswordButton.click();

        // Verify that the error message is displayed
        await expect(ForgotPasswordPage.flashMessage).toHaveText(
            expect.stringContaining("Please enter a valid email address")
        );
  });
});