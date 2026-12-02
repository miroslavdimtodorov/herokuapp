
import { $ } from '@wdio/globals'
import { ChainablePromiseElement } from 'webdriverio'
import Page from './page'

/**
 * Page Object representing the Secure Area page.
 * Contains selectors and methods for secure area functionality.
 */
class SecurePage extends Page {

    /**
     * Success message displayed after a successful login.
     */
    get successMessage(): ChainablePromiseElement {
        return $('#flash')
    }

    /**
     * Logout button.
     */
    get logoutButton(): ChainablePromiseElement {
        return $('a[href="/logout"]')
    }
    get errorMessage(): ChainablePromiseElement {
        return $('#flash')
    }

    /**
     * Logs out from the Secure Area.
     */
    public async logout() {
        await this.logoutButton.click()
    }
}

/**
 * Export a single instance of SecurePage.
 */
export default new SecurePage()
