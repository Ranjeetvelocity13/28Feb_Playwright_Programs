import { test, expect } from "@playwright/test";

test("Home Page Test", async ({ page }) => {

    //Naviagate to url
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //
    let title = await page.title();

    console.log("Page title is :", title);
    await expect(page).toHaveTitle(title);

    //Validation
    //This assertion use the actual page title from the DESKTOP_BROWSERS//
})

test.skip("Page Test 1", async ({ page }) => {

    //Naviagate to url
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //
    let title = await page.title();

    console.log("Page title is :", title);
    await expect(page).toHaveTitle(title);

    //Validation
    //This assertion use the actual page title from the DESKTOP_BROWSERS//
})

//npx playwright test Program2.spec.js --headed --project=chromium


test("Home URL Test", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})

//skip - used to skip/disable test temporarily
//Only 