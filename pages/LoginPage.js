import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {

    //Cons - runs automatically when create a new login page object
    //page is the playwirght pahe object passed form the test
    constructor(page) {
        this.page = page
        this.usernameInput = page.locator('[name="username"]');
        this.passwordInput = page.locator('[name="password"]');
        this.loginButton = page.locator('[type="submit"]')
        this.errorMessage = page.locator('.oxd-alert-content');
        this.dashboardHeading = page.locator('h6');
    }

    //Method
    async openLoginPage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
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
    async Login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    async getDashboardHeading() {
        return await this.dashboardHeading.textContent();
    }

}
//modul.exports = {LoginPage}

//construcotr=  cons is special method inside a class that run automatically when
//u created anew object form that class
// class LoginPage(){
//     constructor(page){
//         this.page = page;
//     }
// }
// const LoginPage = new LoginPage(page);

//Without constructor every method wouldneed page passed to it individuallly


// async login(page,username, passwrd){
//     await page.fill();
// }

// async login(username pass){
//     await this.username.fill(:user:)
// }

//this - means the current object when you write this.page  youre saying the page property 

// loginPage class
// connstructor(page)
// this.page = page
// this.usernameInput = page.locator(...)
// login() uses this.usernameInput 