import { test, expect } from "@playwright/test";

// =====================================================
// ✅ TEST 1: Hard Assertion Example
// If assertion fails → test stops immediately ❌
// =====================================================
test("Data Table 1 - Hard Assertion", async ({ page }) => {

    // 🔹 Step 1: Navigate to Facebook
    await page.goto("https://www.facebook.com/");

    // 🔹 Step 2: Locate email input field
    const email = page.locator('//input[@name="email"]');

    // 🔹 Hard assertion → waits and fails test immediately if not visible
    await expect(email).toBeVisible();

    // 🔹 Corrected locator for Login button (your locator had typo "Log i")
    const loginBtn = page.locator('//button[@name="login"]');

    // 🔹 Hard assertion → if this fails, next line will NOT execute
    await expect(loginBtn).toBeEnabled();

    // ❌ This will NOT print if above assertion fails
    console.log("This will not print if assertion fails");
});


// =====================================================
// ✅ TEST 2: Soft Assertion Example
// If assertion fails → test continues execution ✅
// =====================================================
test("Soft Assertion", async ({ page }) => {

    // 🔹 Step 1: Navigate to Facebook
    await page.goto("https://www.facebook.com/");

    // 🔹 Step 2: Locate email input
    const email = page.locator('//input[@name="email"]');

    // 🔹 Hard assertion (still stops if this fails)
    await expect(email).toBeVisible();

    // 🔹 Locate Login button
    const loginBtn = page.locator('//button[@name="login"]');

    // 🔹 Soft assertion → even if this fails, test continues
    await expect.soft(loginBtn).toBeEnabled();

    // ✅ This WILL print even if soft assertion fails
    console.log("This will print even if soft assertion fails");
});