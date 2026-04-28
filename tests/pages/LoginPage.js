export default class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('input[name="email"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginBtn = page.locator('input[type="submit"]');
        this.home = page.locator('[class="navigation ui-tabs ui-widget ui-widget-content ui-corner-all"]');
    
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }

    async isHomeVisible() {
        return await this.home.isVisible();
    }


}