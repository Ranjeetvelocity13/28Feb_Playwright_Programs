// ===============================
// Playwright Hooks
// ===============================
// Hooks are special functions used to perform
// setup or cleanup actions before or after test execution.

import { test, expect } from "@playwright/test";

// -------------------------------
// Types of Hooks
// -------------------------------
// beforeAll  → Runs ONCE before all tests in the file
// afterAll   → Runs ONCE after all tests in the file
// beforeEach → Runs BEFORE every test
// afterEach  → Runs AFTER every test

// Runs once before all tests
test.beforeAll("Before All Hook", async () => {
  console.log("Runs once before all tests");
});

// Runs once after all tests
test.afterAll("After All Hook", async () => {
  console.log("Runs once after all tests");
});

// Runs before each test
test.beforeEach("Before Each Hook", async () => {
  console.log("Runs before every test");
});

// Runs after each test
test.afterEach("After Each Hook", async () => {
  console.log("Runs after every test");
});

// -------------------------------
// Test Cases
// -------------------------------

test("Test 1", async () => {
  console.log("Executing Test 1");
});

test("Test 2", async () => {
  console.log("Executing Test 2");
});
