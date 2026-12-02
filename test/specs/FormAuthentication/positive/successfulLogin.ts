
import { browser, expect } from '@wdio/globals'
import loginPage from '../../../pageobjects/loginPage'
import securePage from '../../../pageobjects/securePage'

// Valid credentials are loaded from .env,
// with public credentials as fallback.
const username = process.env.LOGIN_USERNAME || 'tomsmith'
const password = process.env.LOGIN_PASSWORD || 'SuperSecretPassword!'

describe('Form Authentication', () => {

    // Test 1 – Successful Login
    it('should successfully login with valid credentials', async () => {

        // Open the Login page
        await loginPage.open()

        // Enter valid credentials and click Login
        await loginPage.login(username, password)

        // Verify that the Secure Area page is opened
        await expect(browser).toHaveUrl('/secure', { containing: true })

        // Verify the successful login message
        await expect(securePage.successMessage).toHaveText(
            expect.stringContaining('You logged into a secure area!')
        )
    })

   
   })