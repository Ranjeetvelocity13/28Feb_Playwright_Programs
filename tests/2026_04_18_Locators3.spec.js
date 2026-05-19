import { test, expect } from "@playwright/test"

const FACEBOOKLINK = "https://www.facebook.com/";

test("Fetch all links from facebook homepage", async ({ page }) => {
    await page.goto(FACEBOOKLINK);

    await page.waitForLoadState('domcontentloaded');
    //find
    const links = await page.locator("//a[@href]");

    const linkCount = await links.count()

    console.log(`Total links found: ${linkCount}`);

    //Array to store link data
    const linkdata = [];

    //Loop through

    for (let i = 0; i < linkCount; i++) {

        const link = links.nth(i);
        //nth is method of playwright locators 
        //nth index start from 0 (zero based index)
        //links - is locators (collection of element)
        //nth(i) - get the specif elemet at index i

        const href = await link.getAttribute("href");

        const text = await link.textContent();

        const cleanText = text.trim();

        linkdata.push({
            index: i + 1,
            url: href,
            text: cleanText
        });

        console.log(`${i + 1}. URL : ${href}`);
        console.log(` Text : ${cleanText}`)
        console.log(`------------------`)

    }
    console.log(linkdata);
})