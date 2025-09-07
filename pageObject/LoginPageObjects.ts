import {Page} from "@playwright/test";
import {UserData} from "../interface/UserData";

class LoginPageObjects {
    private page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async createNewAccount(userData: Partial<UserData>): Promise<void> {
        await this.page.getByTestId('signup-name').fill(userData.username);
        await this.page.getByTestId('signup-email').fill(userData.email);
        await this.page.getByTestId('signup-button').click();
    }

    async clickSignup() {
    }
}

export default LoginPageObjects;