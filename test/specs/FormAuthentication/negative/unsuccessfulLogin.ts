import { browser, expect } from '@wdio/globals'
import loginPage from '../../../pageobjects/loginPage'
import securePage from '../../../pageobjects/securePage'

const username = 'invalidUser'
const password = 'invalidPassword'

describe('Form Authentication', () => {

    // Test 1 – Unsuccessful Login
    it('should not login with invalid credentials', async () => {
        
        // Open the Login page
        await loginPage.open()

        // Enter invalid credentials and click Login
        await loginPage.login(username, password)

       
// Verify the unsuccessful login message
        await expect(securePage.errorMessage).toHaveText(
            expect.stringContaining('Your username is invalid!')
        )
    })
})