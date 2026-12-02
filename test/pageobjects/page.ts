
import { browser } from '@wdio/globals'

/**
 * Main page object containing shared methods,
 * selectors and functionality used across page objects.
 */
export default class Page {
    /**
     * Opens a subpage using the provided path.
     * @param path - Path of the page to open (e.g. /login).
     */
    public open(path: string) {
        return browser.url(`/${path}`)
    };
}
