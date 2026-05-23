import {Given,When,Then,Before,After, setDefaultTimeout} from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { RegisterPage } from '../../pages/registerPage';
import { LoginPage } from '../../pages/loginPage';
import { AccountPage } from '../../pages/accountPage';
import { generateUserData } from '../../utils/testData';
setDefaultTimeout(60000);

let browser: Browser;
let page: Page;

const userData = generateUserData();

let registerPage: RegisterPage;
let loginPage: LoginPage;
let accountPage: AccountPage;

Before(async function () {
    browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(30000);
    registerPage = new RegisterPage(page);
    loginPage = new LoginPage(page);
    accountPage = new AccountPage(page);
});

After(async function () {
    await browser.close();
});

Given('user launches the ParaBank application', async function () {
    await registerPage.openApplication();
});

When('user registers a new account', async function () {
    await registerPage.clickRegisterLink();
    await registerPage.registerUser(userData);
    await registerPage.verifyRegistrationSuccess();
});

When('user logs in with created credentials', async function () {
    await loginPage.logout();
    await loginPage.login(userData.username, userData.password);
});

Then('user should see account overview page', async function () {
    await accountPage.verifyAccountOverviewPage();
});

Then('print the account balance', async function () {
    await accountPage.printAccountBalance();
});