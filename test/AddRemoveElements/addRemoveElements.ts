import { expect } from '@wdio/globals'
import AddRemoveElementsPage from '../pageobjects/addRemoveElementsPage'

describe('Add/Remove Elements Page', () => {
    it('should navigate to Add/Remove Elements Page', async () => {
        await AddRemoveElementsPage.linkAddRemoveElements.click()
        await expect(AddRemoveElementsPage.linkAddRemoveElements).toBeDisplayed()
    })

    it('should show a corect title', async () => {
        await AddRemoveElementsPage.linkAddRemoveElements.click()
        await expect(AddRemoveElementsPage.pageTitle).toBeDisplayed()
    })

    it('should add an elemnt ', async () => {
        await AddRemoveElementsPage.linkAddRemoveElements.click()
        await AddRemoveElementsPage.btnAddElement.click()
        await expect(AddRemoveElementsPage.btnDelete).toBeDisplayed()
    })

    it('should remove an element', async () => {
        await AddRemoveElementsPage.linkAddRemoveElements.click()
        await AddRemoveElementsPage.btnAddElement.click()
        await AddRemoveElementsPage.btnDelete.click()
        await expect(AddRemoveElementsPage.btnDelete).not.toBeDisplayed()
    })
})
