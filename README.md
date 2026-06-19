# SauceDemo Playwright Test Suite

**Name:** Abdullah Irfan  
**Student ID:** SE-231061  

## How to Run

```bash
npm install
npx playwright install chromium
npx playwright test
```

> Add `--headed` to watch the browser in real time, or `--reporter=html` to generate an HTML report.

---

## Project Structure

```
saucedemo-playwright/
├── pages/
│   ├── LoginPage.js       # POM — login screen
│   ├── InventoryPage.js   # POM — product listing screen
│   └── CheckoutPage.js    # POM — cart & checkout flow
├── tests/
│   ├── saucedemo.spec.js  # Part A — 6 automation tests
│   └── login.pom.spec.js  # Part B — POM login tests
├── playwright.config.js
├── package.json
└── README.md
```

## Test Coverage

### Part A — Automation Basics (`tests/saucedemo.spec.js`)

| # | Title | Assertion |
|---|-------|-----------|
| 1 | Login — valid credentials | URL contains `/inventory`, page title is "Products" |
| 2 | Login — invalid password | Error banner is visible and contains error text |
| 3 | Add 2 items to cart | Cart badge shows `2` |
| 4 | Complete checkout | Confirmation message says "Thank you for your order!" |
| 5 | Logout via burger menu | Redirected to login page |
| 6 | Sort by Price (Low to High) | First price ≤ last price; list is fully ascending |

### Part B — Page Object Model (`tests/login.pom.spec.js`)

| # | Title | Notes |
|---|-------|-------|
| POM-1 | Valid login via `LoginPage` | Positive path |
| POM-2 | Invalid login via `LoginPage` | Negative path |

`LoginPage` exposes:
- `goto()` — navigates to the login URL  
- `login(username, password)` — fills the form and submits  
- `getErrorText()` — returns the error banner text  

No locators appear in the test files themselves.