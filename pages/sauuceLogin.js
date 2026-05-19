export class sauuceLogin {

    constructor(page) {
        this.page = page
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button')
        this.errorMessage = page.locator('[data-test="error"]');
    }
    async openApp() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async isErrorVisbile() {
        return await this.errorMessage.isVisible();
    }
    async getErrorText() {
        return await this.errorMessage.textContent();
    }

    async Login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

}