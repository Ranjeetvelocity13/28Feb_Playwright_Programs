import { BasePage } from "./BasePage";

export class RegisterPage1 extends BasePage {

    constructor(page) {
        super(page);

        this.firstnameInput = page.locator('//input[@placeholder="First Name"]');
        this.lastnameInput = page.locator('//input[@placeholder="Last Name"]');
        this.addressInput = page.locator('//textarea[@class="form-control ng-pristine ng-untouched ng-valid"]');
        this.emailInput = page.locator('//input[@type="email"]');
        this.phoneInput = page.locator('//input[@type="tel"]');
        this.genderRadio = page.locator('//input[@type="radio"]');
        this.sumbitButton = page.locator('#submitbtn')
    }

    async navigateToRegisterPage() {
        //await this.page.goto("https://demo.automationtesting.in/Register.html");
        await this.goto('https://demo.automationtesting.in/Register.html');
    }

    async fillFirstName(firstName) {
        await this.enterText(this.firstnameInput, firstName);
    }

    async fillLastName(lastName) {
        await this.enterText(this.lastnameInput, lastName);
    }

    async fillAddress(address) {
        await this.enterText(this.addressInput, address);
    }

    async fillEmail(email) {
        await this.enterText(this.emailInput, email);
    }

    async fillPhoneNumber(phoneNumber) {
        await this.enterText(this.phoneInput, phoneNumber);
    }

    async selectGender() {
        await this.genderRadio.first().check();
    }

    async submit() {
        await this.clcikElement(this.sumbitButton);
    }
    async fillAndSubmit(data) {
        await this.fillFirstName(data.firstName);
        await this.fillLastName(data.lastName);
        await this.fillAddress(data.address);
        await this.fillEmail(data.email);
        await this.fillPhoneNumber(data.phoneNumber);
        await this.selectGender();
    }
}