import { test, expect } from "@playwright/test";
import path from "path";


function getTimeStamp() {
    const currentDate = new Date();
    const date = currentDate.toISOString().split('T')[0]
    console.log(date);
    const time = currentDate.toTimeString().split(" ")[0].replace('-');
    console.log(time);
    return `${date}_${time}`
}
test("Page scre", async ({ page }) => {

    await page.goto("https://www.facebook.com/")

    const filePath = `screenshots/Facebook_${getTimeStamp()}.png`
    await page.screenshot({ path: filePath })
    console.log("Screenshot Saved");

})
