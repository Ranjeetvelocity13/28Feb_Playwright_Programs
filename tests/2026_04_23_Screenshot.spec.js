//Types 
// Page screenshot
// FullPage screenshot
// element screenshot
// screenshot on failure

import { test, expect } from "@playwright/test";
import { error } from "console";

test("Page Screenshot", async ({ page }) => {

    await page.goto('https://www.facebook.com/')

    await page.screenshot({ path: 'screenshots/Facebook_123.png' })

    console.log("Program completed")
});

test("Full page screenshot", async ({ page }) => {

    await page.goto('https://www.facebook.com/');

    await page.screenshot({
        path: "screenshots/Facebook_124.png",
        fullPage: true
    })
})

test("Element screenshot", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    const text = page.locator('//div[@class="xieb3on xur9t0a xv8g3db x5hfqc5 x106a9eq"]');

    await text.screenshot({ path: "screenshots/Facebook_1245.png" })

})

test.only("Screenshot on failure test", async ({ page }) => {

    try {

        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.locator('//button[@type="submit1"]').click();

    }

    catch (error) {
        await page.screenshot({
            path: 'screenshots/Facebook_1246.png',
            fullPage: true
        })
        console.log("Screenshot capute on failure");
        throw error;
    }
})