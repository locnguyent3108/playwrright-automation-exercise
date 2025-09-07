import { Page } from "@playwright/test";
import {UserData} from "../interface/UserData";
import {expect} from "../data/fixtures/page-object-fixtures";


class HomePageObjects {
    private page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async navigateToHomePage() {
        await this.page.goto('/');
        await this.page.waitForLoadState('networkidle');
    }

    async verifyNewAccountCreated(userData: Partial<UserData>) {
        await this.page.getByText(userData.username).isVisible()
        await this.page.getByRole('link', {name: /Logout/}).isVisible();
    }

    async verifyDeleteAccountSuccess() {
        await this.page.getByRole('link', {name: /Delete Account/}).click()
        const deleteSuccessLbl = await this.page.getByTestId('account-deleted').innerText()
        expect(deleteSuccessLbl).toEqual('ACCOUNT DELETED!')
    }
}

export default HomePageObjects;