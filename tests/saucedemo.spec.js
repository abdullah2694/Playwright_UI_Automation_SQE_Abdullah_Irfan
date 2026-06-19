/**
 * Part A — Automation Basics
 * Six end-to-end tests for saucedemo.com
 */
const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage }  = require('../pages/CheckoutPage');

const BASE_URL  = 'https://www.saucedemo.com';
const USERNAME  = 'standard_user';
const PASSWORD  = 'secret_sauce';

/** Helper — log in and wait for the inventory page to be fully loaded. */
async function loginAs(page, username = USERNAME, password = PASSWORD) {
  await page.goto(BASE_URL);
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
  await page.waitForURL('**/inventory.html');
  await page.locator('.inventory_list').waitFor({ state: 'visible' });
}

// ─────────────────────────────────────────────────────────────
// Test 1 — Login with valid credentials
// ─────────────────────────────────────────────────────────────
test('1 | Login — valid credentials should land on the inventory page', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill(PASSWORD);
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/.*inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// ─────────────────────────────────────────────────────────────
// Test 2 — Login with invalid password
// ─────────────────────────────────────────────────────────────
test('2 | Login — invalid password should show an error message', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill('wrong_password');
  await page.locator('#login-button').click();

  const errorBanner = page.locator('[data-test="error"]');
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toContainText('Username and password do not match');
});

// ─────────────────────────────────────────────────────────────
// Test 3 — Add 2 items to cart
// ─────────────────────────────────────────────────────────────
test('3 | Cart — adding 2 items should show badge count of 2', async ({ page }) => {
  await loginAs(page);

  const inventory = new InventoryPage(page);
  await inventory.addItemsToCart(2);

  await expect(inventory.cartBadge).toHaveText('2');
});

// ─────────────────────────────────────────────────────────────
// Test 4 — Complete checkout
// ─────────────────────────────────────────────────────────────
test('4 | Checkout — completing an order should show the confirmation message', async ({ page }) => {
  await loginAs(page);

  const inventory = new InventoryPage(page);
  await inventory.addItemsToCart(1);

  const checkout = new CheckoutPage(page);
  await checkout.goToCart();
  await checkout.startCheckout();
  await checkout.fillShippingInfo('Ali', 'Khan', '75600');
  await checkout.finishOrder();

  const confirmText = await checkout.getConfirmationText();
  expect(confirmText).toContain('Thank you for your order!');
});

// ─────────────────────────────────────────────────────────────
// Test 5 — Logout via burger menu
// ─────────────────────────────────────────────────────────────
test('5 | Logout — clicking Logout should redirect to the login page', async ({ page }) => {
  await loginAs(page);

  const inventory = new InventoryPage(page);
  await inventory.openBurgerMenu();
  await expect(page.locator('#logout_sidebar_link')).toBeVisible();
  await inventory.logout();

  await expect(page).toHaveURL(BASE_URL + '/');
  await expect(page.locator('#login-button')).toBeVisible();
});

// ─────────────────────────────────────────────────────────────
// Test 6 — Sort products by Price (Low to High)
// ─────────────────────────────────────────────────────────────
test('6 | Sort — Price (Low to High) should show cheapest product first', async ({ page }) => {
  await loginAs(page);

  // DEBUG — remove after confirming test passes
  console.log('URL after login:', page.url());
  console.log('Page title:', await page.title());

  const inventory = new InventoryPage(page);
  await inventory.sortBy('lohi');

  const priceTexts = await inventory.getPrices();
  const prices = priceTexts.map(t => parseFloat(t.replace('$', '')));

  expect(prices[0]).toBeLessThanOrEqual(prices[prices.length - 1]);

  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
  }
});