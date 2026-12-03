import { $ } from '@wdio/globals'
import { ChainablePromiseElement } from 'webdriverio'
import Page from './page'

class AbTestingPage extends Page {
    get heading(): ChainablePromiseElement {
        return $('h3')
    }
    get description(): ChainablePromiseElement {
        return $('p')
    }
    public open() {
        return super.open('abtest')
    }
}

export default new AbTestingPage()
