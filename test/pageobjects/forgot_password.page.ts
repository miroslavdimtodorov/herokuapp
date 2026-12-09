
import { $ } from '@wdio/globals'
import { ChainablePromiseElement } from 'webdriverio'
import Page from './page';

class ForgotPasswordPage extends Page {

    get emailField(): ChainablePromiseElement {
        return $('#email');
    }

    get retrievePasswordButton(): ChainablePromiseElement {
        return $('=Retrieve password');
    }

    get flashMessage(): ChainablePromiseElement {
    return $('#content');
    }

    // Open the Forgot Password page
   public open() {
    return super.open('forgot_password');
}

        // Enter email and click Retrieve password
    async retrievePassword(email: string): Promise<void> {
        await this.emailField.setValue(email);
        await this.retrievePasswordButton.click();
    }

}

export default new ForgotPasswordPage();
