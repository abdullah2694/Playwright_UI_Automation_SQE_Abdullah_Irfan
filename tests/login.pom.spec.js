/**
 * Part B — Page Object Model
 *
 * Login tests refactored to use the LoginPage class.
 * No locators appear directly in this file — all selectors
 * live inside pages/LoginPage.js.
 */
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

// ─────────────────────────────────────────────────────────────
// Positive test — valid credentials
// ─────────────────────────────────────────────────────────────
test('POM | Login — valid credentials should land on the inventory page', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(USERNAME, PASSWORD);

  // Assert: redirected to inventory page after successful login
  await expect(page).toHaveURL(/.*inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// ─────────────────────────────────────────────────────────────
// Negative test — wrong password
// ─────────────────────────────────────────────────────────────
test('POM | Login — wrong password should display an error banner', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(USERNAME, 'bad_password_123');

  // Assert: error message is visible and contains the expected copy
  await expect(loginPage.errorMessage).toBeVisible();
  const errorText = await loginPage.getErrorText();
  expect(errorText).toContain('Username and password do not match');
});