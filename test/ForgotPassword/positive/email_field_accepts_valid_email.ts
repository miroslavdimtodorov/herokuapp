import { expect } from '@wdio/globals';
import ForgotPasswordPage from '../../pageobjects/forgot_password.page';


describe('Forgot Password tests', () => {

  it('should successfully send password recovery email', async () => {
    const validEmail = 'Test@test.com';

    // Open the Forgot Password page
    await ForgotPasswordPage.open();

    // Enter the valid email address
    await ForgotPasswordPage.emailField.setValue(validEmail);

    // Click the "Send Instructions" button
    await ForgotPasswordPage.retrievePasswordButton.click();

    // Verify that the email address was entered correctly
    await expect(ForgotPasswordPage.emailField).toHaveValue(validEmail);

    await expect(ForgotPasswordPage.flashMessage).toHaveText(
      expect.stringContaining("Your e-mail's been sent!")
    );

  });
});