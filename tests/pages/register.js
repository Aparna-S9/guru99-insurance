const { expect } = require('@playwright/test');

class RegisterPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://demo.guru99.com/insurance/v3/register.php';
    
    // Form fields
    this.firstNameInput = page.locator('input[name="firstname"]');
    this.lastNameInput = page.locator('input[name="lastname"]');
    this.phoneInput = page.locator('input[name="phonenumber"]');
    this.emailInput = page.locator('input[name="emailid"]');
    this.addressInput = page.locator('textarea[name="address"]');
    this.cityInput = page.locator('input[name="city"]');
    this.stateInput = page.locator('input[name="state"]');
    this.postalCodeInput = page.locator('input[name="postalcode"]');
    this.countrySelect = page.locator('select[name="country"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.confirmPasswordInput = page.locator('input[name="confirmpassword"]');
    this.submitButton = page.locator('input[type="submit"][value="Submit"]');
    this.resetButton = page.locator('input[type="reset"]');
  }

  async goto() {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async fillFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
  }

  async fillLastName(lastName) {
    await this.lastNameInput.fill(lastName);
  }

  async fillPhone(phone) {
    await this.phoneInput.fill(phone);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillAddress(address) {
    await this.addressInput.fill(address);
  }

  async fillCity(city) {
    await this.cityInput.fill(city);
  }

  async fillState(state) {
    await this.stateInput.fill(state);
  }

  async fillPostalCode(postalCode) {
    await this.postalCodeInput.fill(postalCode);
  }

  async selectCountry(country) {
    await this.countrySelect.selectOption(country);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async fillConfirmPassword(confirmPassword) {
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  async submit() {
    await this.submitButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async reset() {
    await this.resetButton.click();
  }

  async registerUser(userData) {
    await this.fillFirstName(userData.firstName);
    await this.fillLastName(userData.lastName);
    await this.fillPhone(userData.phone);
    await this.fillEmail(userData.email);
    await this.fillAddress(userData.address);
    await this.fillCity(userData.city);
    await this.fillState(userData.state);
    await this.fillPostalCode(userData.postalCode);
    await this.selectCountry(userData.country);
    await this.fillPassword(userData.password);
    await this.fillConfirmPassword(userData.confirmPassword);
    await this.submit();
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async isPageLoaded() {
    return await this.page.locator('h1').isVisible();
  }
}

module.exports = RegisterPage;
