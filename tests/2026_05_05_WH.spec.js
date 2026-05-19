import { test, expect } from "@playwright/test";

test("WH - Window Handling", async ({ browser }) => {

    // =====================================================
    // 🔹 Step 1: Create a new browser context (isolated session)
    // =====================================================
    const context = await browser.newContext();

    // =====================================================
    // 🔹 Step 2: Open a new page (Parent Page)
    // =====================================================
    const page = await context.newPage();

    // 🔹 Navigate to OrangeHRM (Login page is safer than dashboard directly)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // =====================================================
    // 🔹 Step 3: Click link that opens a new tab (Child Page)
    // Capture child page using context event
    // =====================================================
    const [newPage] = await Promise.all([
        context.waitForEvent('page'), // waits for new tab
        page.click("//a[contains(text(),'OrangeHRM, Inc')]")
    ]);

    // 🔹 Wait for child page to load
    await newPage.waitForLoadState('domcontentloaded');

    // =====================================================
    // 🔹 Step 4: Print titles of both pages
    // =====================================================
    console.log("Parent Page Title :", await page.title());
    console.log("Child Page Title  :", await newPage.title());

    // =====================================================
    // 🔹 Step 5: Perform actions on child page
    // =====================================================
    await newPage.fill('#Form_submitForm_EmailHomePage', 'test@gmail.com');
    await newPage.click("#Form_submitForm_action_request");

    // =====================================================
    // 🔹 Step 6: Switch focus back to parent page
    // =====================================================
    await page.bringToFront();

    // 🔹 Perform login on parent page
    await page.fill('//input[@name="username"]', 'Admin');
    await page.fill('//input[@name="password"]', 'admin123');
    await page.locator('//button[@type="submit"]').click();

    // 🔹 Validate successful login
    await expect(page).toHaveURL(/dashboard/);

    // =====================================================
    // 🔹 Step 7: Switch again to child page
    // =====================================================
    await newPage.bringToFront();

    // 🔹 Optional wait (only for demo, avoid in real tests)
    await newPage.waitForTimeout(5000);

});