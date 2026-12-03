import { expect } from '@wdio/globals'
import AbTestingPage from '../pageobjects/abTesting.page'

describe('A/B Testing page', () => {

    describe('happy path', () => {
        it('should show one of the two A/B variants as the heading', async () => {
            await AbTestingPage.open()
            await expect(AbTestingPage.heading).toBeDisplayed()
            const headingText = await AbTestingPage.heading.getText()
            expect(['A/B Test Control', 'A/B Test Variation 1']).toContain(headingText)

        })
        it('should show the split-testing description', async () => {
            await AbTestingPage.open()
            await expect(AbTestingPage.description).toBeDisplayed()

            await expect(AbTestingPage.description).toHaveText(
                expect.stringContaining('split testing')

            )

        })

    })

})