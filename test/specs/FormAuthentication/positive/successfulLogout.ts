
import { browser, expect } from '@wdio/globals'
import loginPage from '../../../pageobjects/loginPage'
import securePage from '../../../pageobjects/securePage'

// Valid credentials
const username = process.env.LOGIN_USERNAME || 'tomsmith'
const password = process.env.LOGIN_PASSWORD || 'SuperSecretPassword!'

describe('Form Authentication', () => {

    // Test 2 – Successful Logout
    it('should successfully logout', async () => {

        // Open the Login page
        await loginPage.open()

        // Log in with valid credentials
        await loginPage.login(username, password)

        // Click the Logout button
        await securePage.logout()

        // Verify that the Login page is displayed again
        await expect(browser).toHaveUrl('/login', { containing: true })
    })
})
