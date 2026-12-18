import Page from './page';


class AccessibilityIssuesPage extends Page {
    public get linkAccessibilityIssues() {
        return $('a=Accessibility Issues')
    }

    public get inputSearch() {
        return $('#search-input')
    }

    public get selectSize() {
        return $('#size-select')
    }

    public get btnIcon() {
        return $('#icon-button')
    }

    public get linkIconReload() {
        return $('#icon-link')
    }

    public get pageTitle() {
        return $('h3=Accessibility Issues')
    }

    public get imgProfile() {
        return $('#profile-image')
    }

    public get faintText() {
        return $('#faint-text')
    }

    public get linkShowFixedPage() {
        return $('a[href="/accessibility_issues?fixed=true"]')
    }
}


export default new AccessibilityIssuesPage()