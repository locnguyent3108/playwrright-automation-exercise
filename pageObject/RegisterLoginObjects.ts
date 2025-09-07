import {expect, Page} from "@playwright/test";
import {UserData} from "../interface/UserData";

class RegisterLoginObjects {
    private page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async isPageDisplay(): Promise<boolean> {
        return await this.page.getByText('Enter Account Information').isVisible()
    }

    async fillFullInformationRegistrationForm(userData: UserData): Promise<void> {

    }

    async submitFormWithRequiredField(userData: Partial<UserData>):Promise<RegisterLoginObjects> {
        await this
            .selectTitle()
            .then( obj => this.inputUserName(userData))
            .then( obj => this.inputFirstName(userData))
            .then(obj => this.inputLastName(userData))
            .then(obj => this.inputAddress(userData))
            .then(obj=> this.inputState(userData))
            .then(obj => this.selectCountry(userData))
            .then(obj => this.inputPassword(userData))
            .then(obj => this.inputState(userData))
            .then(obj => this.inputZipCode(userData))
            .then(obj => this.inputMobileNumber(userData))
            .then(obj => this.selectDoB(userData))
            .then(obj => this.inputCity(userData))
        return this
    }

    async tickReceiveSpecialOffer(): Promise<RegisterLoginObjects> {
        await this.page.getByLabel('Receive special offers from our partners!').check();
        return this
    }

    async clickCreateAccountBtn(): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('create-account').click()
        return this
    }

    async selectTitle(): Promise<RegisterLoginObjects> {
        const options = ['#id_gender1', '#id_gender2']
        const randomGender = options[Math.floor(Math.random() * options.length)]
        await this.page.locator(randomGender).check()
        return this;
    }

    async inputUserName(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('name').fill(userData.username);
        return this
    }

    async inputPassword(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('password').fill(userData.password);
        return this
    }

    async selectDoB(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        const DobArrs = userData.dob.split('-')

        const optionDay = this.page.getByTestId('days')
        const day = String(Number(DobArrs[2]))
        await optionDay.selectOption(day)

        const optionMonth =  this.page.getByTestId('months')
        const month = String(Number(DobArrs[1]))
        await optionMonth.selectOption(month)

        const optionYear =  this.page.getByTestId('years')
        const year = String(Number(DobArrs[0]))
        await optionYear.selectOption(year  )
        return this
    }

    async tickSignUpForNewLetter(): Promise<RegisterLoginObjects> {
        // await this.page.locator('.uniform-newsletter').click()
        await this.page.getByLabel('newsletter').check()
        return this
    }

    async inputFirstName(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('first_name').fill(userData.firstName);
        return this
    }

    async inputLastName(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('last_name').fill(userData.lastName);
        return this
    }

    async inputCompany() {

    }

    async inputAddress(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('address').fill(userData.address);
        return this
    }

    async inputAddress2() {

    }

    async selectCountry(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        const dropdownCountry = this.page.getByTestId('country');
        await dropdownCountry.selectOption(userData.country)
        return this
    }

    async inputState(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('state').fill(userData.state);
        return this
    }

    async inputCity(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('city').fill(userData.city);
        return this
    }

    async inputZipCode(userData: Partial<UserData>): Promise<RegisterLoginObjects> {
        await this.page.getByTestId('zipcode').fill(userData.zipcode)
        return this
    }

    async inputMobileNumber(userData: Partial<UserData>): Promise<RegisterLoginObjects>  {
        await this.page.getByTestId('mobile_number').fill(userData.mobile)
        return this
    }

    async isEmailEditable() {

    }

    async isNameEditable(): Promise<boolean> {
        return true;
    }

    async verifyAccountCreated(): Promise<void> {
        const accountCreatedSuccess = await this.page.getByTestId('account-created').innerText();
        expect(accountCreatedSuccess).toEqual('ACCOUNT CREATED!');
    }

    async clickContinueAfterCreated(): Promise<void> {
        await this.page.getByTestId('continue-button').click()
    }
}

export default RegisterLoginObjects;