
import { test as base } from '@playwright/test';
import navigateMenuObjects from "../../pageObject/NavigateMenuObjects";
import RegisterLoginObjects from '../../pageObject/RegisterLoginObjects';
import HomePageObjects from '../../pageObject/HomePageObjects';
import LoginPageObjects from "../../pageObject/LoginPageObjects";
import NavigateMenuObjects from "../../pageObject/NavigateMenuObjects";
type myFixture = {
    navigateMenuObjects: NavigateMenuObjects;
    registerLoginObjects: RegisterLoginObjects;
    homePageObjects: HomePageObjects;
    loginPageObjects: LoginPageObjects;
}


export const test = base.extend<myFixture>({
    navigateMenuObjects: async ({ page }, use) => {
        await use(new NavigateMenuObjects(page));
    },
    registerLoginObjects: async ({ page }, use) => {
        await use(new RegisterLoginObjects(page))
    },
    homePageObjects: async ({ page }, use) => {
        await use(new HomePageObjects(page))
    },
    loginPageObjects: async ({ page }, use) => {
        await use(new LoginPageObjects(page))
    }
})

export { expect } from '@playwright/test';