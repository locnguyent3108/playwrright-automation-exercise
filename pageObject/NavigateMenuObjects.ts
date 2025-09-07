import { Page } from "@playwright/test";


class NavigateMenu {
    private page: Page;
    constructor( page: Page) {
        this.page = page;
    }

    async navigateToSignupSignIn() {
        await this.page.getByRole('link', {name: ' Signup / Login' }).click();
    }
}   

export default NavigateMenu;