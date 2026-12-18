import Page from './page';


class AddRemoveElementsPage extends Page {
    public get linkAddRemoveElements() {
        return $('a[href="/add_remove_elements/"]')
    }

    public get pageTitle() {
        return $('h3=Add/Remove Elements')
    }

    public get btnAddElement() {
        return $('button[onclick="addElement()"]')

    }

    public get btnDelete() {
        return $('button.added-manually')
    }
}
export default new AddRemoveElementsPage()