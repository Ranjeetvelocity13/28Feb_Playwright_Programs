import { test, expect } from "@playwright/test";
import loginData from "../testdata1/userData1.json";

for (const data of loginData) {

    test(`OrangeHRM Login Test - ${data.username}`, async ({ page }) => {

        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

        await page.locator('input[name="username"]').fill(data.username);

        await page.locator('input[name="password"]').fill(data.password);

        await page.locator('button[type="submit"]').click();

        if (data.expectedResult === "success") {

            await expect(page).toHaveURL(/dashboard/);

            console.log("✅ Valid Login");

        } else {

            await expect(page.locator(".oxd-alert-content-text")).toContainText("Invalid credentials");
            console.log("❌ Invalid Login");

        }

    });

}