
import { expect } from '@wdio/globals';
import DropdownPage from '../../pageobjects/dropdownPage';


describe('Dropdown tests', () => {

    // Test 1
    it('should open Dropdown page successfully', async () => {
        await DropdownPage.open();

        await expect(DropdownPage.dropdownList).toBeDisplayed();
    });

    // Test 2
    it('should select Option 1', async () => {
        await DropdownPage.open();

        await DropdownPage.dropdownList.selectByAttribute('value', '1');

        await expect(DropdownPage.option1).toBeSelected();
    });

    // Test 3
    it('should select Option 2', async () => {
        await DropdownPage.open();

        await DropdownPage.dropdownList.selectByAttribute('value', '2');

        await expect(DropdownPage.option2).toBeSelected();
    });

    

});
