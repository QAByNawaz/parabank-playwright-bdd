import { Page, Locator, expect } from '@playwright/test';

export class AccountPage {

    readonly page: Page;

    readonly accountOverviewHeading: Locator;
    readonly accountBalance: Locator;

    constructor(page: Page) {

        this.page = page;
        this.accountOverviewHeading = page.locator('h1.title', { hasText: 'Accounts Overview' });
        this.accountBalance = page.locator('td:has-text("$")').first();
    }

    async verifyAccountOverviewPage() {

        await expect(this.accountOverviewHeading).toBeVisible();
    }

    async printAccountBalance() {

        const balance = await this.accountBalance.textContent();
        console.log('==============================');
        console.log(`Account Balance: ${balance}`);
        console.log('==============================');
        await this.page.screenshot({ path: 'screenshots/account-overview.png', fullPage: true });
    }
}