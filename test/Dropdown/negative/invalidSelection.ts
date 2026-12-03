import { expect } from '@wdio/globals';
import DropdownPage from '../../pageobjects/dropdownPage';


describe('Dropdown negative tests', () => {
    
    // Test 2 - Verify Option 3 does not exist
    

it('should not contain Option 3', async () => {
        await DropdownPage.open();

        await expect(DropdownPage.option3).not.toExist();
    });
    });