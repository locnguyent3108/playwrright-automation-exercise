import { test } from "../data/fixtures/page-object-fixtures";
import {NewUserBuilder} from "../data/builders/NewUserBuilder";
import {expect} from "@playwright/test";
import homePageObjects from "../pageObject/HomePageObjects";

let userData = {}
test.beforeEach(async ({ homePageObjects }) => {
  userData = new NewUserBuilder().build()
  await homePageObjects.navigateToHomePage();
});

test('Register User Success', async ({ navigateMenuObjects, loginPageObjects, registerLoginObjects, homePageObjects }) => {
  await navigateMenuObjects.navigateToSignupSignIn();
  await test.step('1. click on SignUp/Login button and verify new user signup visible', async () => {
    await loginPageObjects.createNewAccount(userData);
    // verify register page display
    const isDisplay = await registerLoginObjects.isPageDisplay();
    expect(isDisplay).toEqual(true);
  })

  await test.step('2. Fill details: Title, Name, Email, Password, Date of birth and select checkbox `Sign up for our newsletter', async () => {
    await registerLoginObjects.submitFormWithRequiredField(userData)
    await registerLoginObjects.tickSignUpForNewLetter()
  })

  await test.step('3. Select checkbox Receive special offers from our partners!', async () => {
    await registerLoginObjects.tickReceiveSpecialOffer();
  })

  await test.step('4. Click create account button', async () => {
    await registerLoginObjects.clickCreateAccountBtn();
  })

  await test.step('6. Verify Account created popup is visible', async () => {
    await registerLoginObjects.verifyAccountCreated()
    await registerLoginObjects.clickContinueAfterCreated()
  })

  await test.step('7. Verify that message Logged in as username is visible', async () => {
    await homePageObjects.verifyNewAccountCreated(userData)
  })

  await test.step('8. Verify delete account success', async () =>{
    await homePageObjects.verifyDeleteAccountSuccess()
  })
});