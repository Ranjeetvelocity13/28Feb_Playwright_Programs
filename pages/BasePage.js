import { test } from "@playwright/test"
export class BasePage {

    constructor(page) {
        this.page = page;
    }
    async clcikElement(locator) {
        await locator.click();
    }

    async enterText(locator, text) {
        await locator.fill(text);
    }

    async getText(locator) {
        return await locator.textContent();
    }

    async selectDropDown(locator, optionText) {
        await locator.selectOption({ label: optionText });
    }

    async isVisible(locator) {
        return await locator.isVisible();
    }

    async goto(url) {
        await this.page.goto(url);
    }
}