import { test, expect } from "@playwright/test";
import process from "process";

// =====================================================
// ✅ TEST 1: Login with valid credentials
// Covers:
// - toHaveTitle
// - toBeVisible
// - toHaveURL
// - toContainText
// =====================================================
test.only("Login with valid cred", async ({ page }) => {

    // 🔹 Step 1: Navigate to login page
    await page.goto("https://the-internet.herokuapp.com/login");

    // 🔹 Step 2: Verify page title
    await expect(page).toHaveTitle("The Internet");

    // 🔹 Step 3: Verify all login elements are visible
    await expect(page.locator("#username")).toBeVisible();
    await expect(page.locator("#password")).toBeVisible();
    await expect(page.locator('//button[@type="submit"]')).toBeVisible();

    // 🔹 Step 4: Enter valid credentials
    await page.locator("#username").fill("tomsmith");
    await page.fill("#password", "SuperSecretPassword!");

    // 🔹 Step 5: Click login button
    await page.locator('//button[@type="submit"]').click();

    // 🔹 Step 6: Validate successful login using URL
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure");
    await expect(page).toHaveURL(/secure/); // Partial match using regex

    // 🔹 Step 7: Validate success message and heading
    await expect(page.locator('#flash')).toBeVisible();
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");
    await expect(page.locator("h2")).toContainText("Secure Area");
});


// =====================================================
// ✅ TEST 2: Add and Remove Elements
// Covers:
// - toHaveText
// - toHaveCount
// - toBeVisible
// - toBeEnabled
// =====================================================
test("Add and remove element", async ({ page }) => {

    // 🔹 Step 1: Navigate to page
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");

    // 🔹 Step 2: Verify page heading
    await expect(page.locator("h3")).toHaveText("Add/Remove Elements");

    // 🔹 Step 3: Initially no elements should be present
    await expect(page.locator('.added-manually')).toHaveCount(0);

    // 🔹 Step 4: Locate Add button and validate
    const addBtn = page.locator('//button[@onclick="addElement()"]');
    await expect(addBtn).toBeVisible();
    await expect(addBtn).toBeEnabled();

    // 🔹 Step 5: Click Add button multiple times
    await addBtn.click();
    await addBtn.click();
    await addBtn.click();

    // 🔹 Step 6: Validate 3 elements are added
    await expect(page.locator('.added-manually')).toHaveCount(3);

    // 🔹 Step 7: Verify text of first added element
    await expect(page.locator('.added-manually').first()).toHaveText("Delete");

    // 🔹 Step 8: Remove one element
    await page.locator('.added-manually').first().click();

    // 🔹 Step 9: Validate count decreased
    await expect(page.locator('.added-manually')).toHaveCount(2);
});


// =====================================================
// ✅ TEST 3: Data Table Validation
// Covers:
// - toBeVisible
// - toHaveText
// - toContainText
// - toBeGreaterThan (non-auto waiting)
// =====================================================
test("Data Table", async ({ page }) => {

    // 🔹 Step 1: Navigate to table page
    await page.goto("https://the-internet.herokuapp.com/tables");

    // 🔹 Step 2: Verify table is visible
    await expect(page.locator("#table1")).toBeVisible();

    // 🔹 Step 3: Validate table headers
    const header = page.locator("#table1 thead th");
    await expect(header.nth(0)).toHaveText("Last Name");
    await expect(header.nth(1)).toHaveText("First Name");
    await expect(header.nth(2)).toHaveText("Email");

    // 🔹 Step 4: Validate number of rows (Non auto-wait assertion)
    const rowCount = await page.locator("#table1 tbody tr").count();
    expect(rowCount).toBeGreaterThan(0);

    // 🔹 Step 5: Validate first row data
    await expect(
        page.locator("#table1 tbody tr").first().locator("td").first()
    ).toHaveText("Smith");

    // 🔹 Step 6: Validate price column contains $
    await expect(
        page.locator("#table1 tbody tr").first().locator("td").nth(3)
    ).toContainText("$");
});


// =====================================================
// ✅ TEST 4: Simple Non Auto-Wait Assertion Example
// Covers:
// - toBe (synchronous assertion)
// =====================================================
test.only("Data Table 1", async ({ page }) => {

    // 🔹 Step 1: Navigate to page (not required here, but kept for structure)
    await page.goto("https://the-internet.herokuapp.com/tables");

    // 🔹 Step 2: Validate simple number using expect
    let number = 5;

    // 🔹 Non auto-wait assertion (immediate check)
    expect(number).toBe(5);
});