/**
 * LoginPage — Page Object Model for the SauceDemo login screen.
 * Encapsulates all locators and actions so tests stay locator-free.
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput  = page.locator('#user-name');
    this.passwordInput  = page.locator('#password');
    this.loginButton    = page.locator('#login-button');
    this.errorMessage   = page.locator('[data-test="error"]');
  }

  /** Navigate to the login page. */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Fill credentials and submit the login form.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Returns the text content of the error banner (or null if absent). */
  async getErrorText() {
    return this.errorMessage.textContent();
  }
}

module.exports = { LoginPage };