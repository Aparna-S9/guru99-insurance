import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
Given('user navigates to registration page', async function () {
    await this.registerPage.goto();
}
);

When('user fills the registration form with valid data', async function () {
    await this.registerPage.fillFirstName('John');
    await this.registerPage.fillLastName('Doe');
    await this.registerPage.fillPhone('1234567890');
    await this.registerPage.fillEmail('john.doe@example.com');
    await this.registerPage.fillAddress('123 Main St');
    await this.registerPage.fillCity('New York');
    await this.registerPage.fillState('NY');
    await this.registerPage.fillPostalCode('10001');
    await this.registerPage.selectCountry('USA');
    await this.registerPage.fillPassword('Password123');
    await this.registerPage.fillConfirmPassword('Password123');
}
);

Then('user should be registered successfully', async function () {
    await expect(this.registerPage.successMessage).toBeVisible();
}
);
