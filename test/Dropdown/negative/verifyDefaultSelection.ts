import { expect } from '@wdio/globals';
import DropdownPage from '../../pageobjects/dropdownPage';


describe('Dropdown negative tests', () => {

    // Test 1
    it('should verify default selection', async () => {
        await DropdownPage.open();
        await expect(DropdownPage.option1).not.toBeSelected();
        await expect(DropdownPage.option2).not.toBeSelected();

    });

    
    });