import { expect } from '@wdio/globals'
import AccessibilityIssuesPage from '../../pageobjects/accessibilityIssuesPage'

describe('Accessibility Page', () => {
    // Navigation to page
    it('should navigate to Accessibility Issue page', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await expect(AccessibilityIssuesPage.pageTitle).toBeDisplayed()
    })
    // Search bar
    it('should see the search bar', async () => {
        await AccessibilityIssuesPage.inputSearch.click()
        await expect(AccessibilityIssuesPage.inputSearch).toBeDisplayed()
    })

    it('should input text in the search bar', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await AccessibilityIssuesPage.inputSearch.setValue('test')
        await expect(AccessibilityIssuesPage.inputSearch).toHaveValue('test')
    })

    it('should select Small in the size dropdown', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await AccessibilityIssuesPage.selectSize.selectByVisibleText('Small')
        await expect(AccessibilityIssuesPage.selectSize).toHaveValue('Small')
    })

    it('should select Large in the size dropdown', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await AccessibilityIssuesPage.selectSize.selectByVisibleText('Large')
        await expect(AccessibilityIssuesPage.selectSize).toHaveValue('Large')
    })

    it('should see the correct title', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await expect(AccessibilityIssuesPage.pageTitle).toHaveText('Accessibility Issues')
    })

    it(' should shown and select show fixxed page', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await AccessibilityIssuesPage.linkShowFixedPage.click()
        await expect(browser).toHaveUrl('fixed=true', {
            containing: true
        })
    })

    it('should see the settings icon', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await expect(AccessibilityIssuesPage.btnIcon).toBeDisplayed()
    })

    it('should show the text this page is hard to read ', async () => {
        await AccessibilityIssuesPage.linkAccessibilityIssues.click()
        await expect(AccessibilityIssuesPage.faintText).
            toHaveText('This page is hard to read')
    })

})
