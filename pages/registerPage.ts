import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {

    readonly page: Page;

    readonly paraBankLogo: Locator;
    readonly registerLink: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly phoneInput: Locator;
    readonly ssnInput: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatedPasswordInput: Locator;

    readonly registerButton: Locator;
    readonly registrationSuccessMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.paraBankLogo = page.locator("//img[@title='ParaBank']");
        this.registerLink = page.locator('a:has-text("Register")');

        this.firstNameInput = page.locator('input[id="customer.firstName"]');
        this.lastNameInput = page.locator('input[id="customer.lastName"]');
        this.addressInput = page.locator('input[id="customer.address.street"]');
        this.cityInput = page.locator('input[id="customer.address.city"]');
        this.stateInput = page.locator('input[id="customer.address.state"]');
        this.zipCodeInput = page.locator('input[id="customer.address.zipCode"]');
        this.phoneInput = page.locator('input[id="customer.phoneNumber"]');
        this.ssnInput = page.locator('input[id="customer.ssn"]');
        this.usernameInput = page.locator('input[id="customer.username"]');
        this.passwordInput = page.locator('input[id="customer.password"]');
        this.repeatedPasswordInput = page.locator('input[id="repeatedPassword"]');

        this.registerButton = page.locator('input[value="Register"]');

        this.registrationSuccessMessage = page.locator(
            'text=Your account was created successfully'
        );
    }

    async openApplication() {

        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
        await expect(this.paraBankLogo).toBeVisible();
    }

    async clickRegisterLink() {

        await this.registerLink.click();
    }

    async registerUser(userData: any) {

        await this.firstNameInput.fill(userData.firstName);
        await this.lastNameInput.fill(userData.lastName);
        await this.addressInput.fill(userData.address);
        await this.cityInput.fill(userData.city);
        await this.stateInput.fill(userData.state);
        await this.zipCodeInput.fill(userData.zipCode);
        await this.phoneInput.fill(userData.phone);
        await this.ssnInput.fill(userData.ssn);

        await this.usernameInput.fill(userData.username);

        console.log(`Generated Username: ${userData.username}`);

        await this.passwordInput.fill(userData.password);
        await this.repeatedPasswordInput.fill(userData.password);

        await this.registerButton.click();
    }

    async verifyRegistrationSuccess() {

        await expect(this.registrationSuccessMessage).toBeVisible();
    }
}