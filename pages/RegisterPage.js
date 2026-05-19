export class RegisterPage {

    constructor(page) {
        this.page = page;

        this.firstnameInput = page.locator('//input[@placeholder="First Name"]');
        this.lastnameInput = page.locator('//input[@placeholder="Last Name"]');
        this.addressInput = page.locator('//textarea[@class="form-control ng-pristine ng-untouched ng-valid"]');
        this.emailInput = page.locator('//input[@type="email"]');
        this.phoneInput = page.locator('//input[@type="tel"]');
        this.genderRadio = page.locator('//input[@type="radio"]');
        this.sumbitButton = page.locator('#submitbtn')
    }

    async navigateToRegisterPage() {
        await this.page.goto("https://demo.automationtesting.in/Register.html");
    }

    async fillFirstName(firstName) {
        await this.firstnameInput.fill(firstName);
    }

    async fillLastName(lastName) {
        await this.lastnameInput.fill(lastName);
    }

    async fillAddress(address) {
        await this.addressInput.fill(address);
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
    }

    async fillPhoneNumber(phoneNumber) {
        await this.phoneInput.fill(phoneNumber);
    }

    async selectGender() {
        await this.genderRadio.first().check();
    }

    async submit() {
        await this.sumbitButton.click();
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