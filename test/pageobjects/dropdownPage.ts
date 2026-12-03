import { $ } from '@wdio/globals'
import { ChainablePromiseElement } from 'webdriverio'
import Page from './page';

class DropdownPage extends Page {

    get dropdownList(): ChainablePromiseElement {
        return $('#dropdown');
    }

    get option1(): ChainablePromiseElement {
        return $('#dropdown option[value="1"]');
    }

    get option2(): ChainablePromiseElement {
        return $('#dropdown option[value="2"]');
    }

    get option3(): ChainablePromiseElement {
    return $('#dropdown option[value="3"]');
}

    public open() {
        return super.open('dropdown');
    }

}

export default new DropdownPage();
