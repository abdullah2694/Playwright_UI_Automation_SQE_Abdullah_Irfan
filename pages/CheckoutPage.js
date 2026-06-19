/**
 * CheckoutPage — Page Object Model covering the SauceDemo cart → checkout flow.
 */
class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Cart
    this.cartIcon          = page.locator('.shopping_cart_link');
    this.checkoutButton    = page.locator('[data-test="checkout"]');

    // Step 1 — customer info
    this.firstNameInput    = page.locator('[data-test="firstName"]');
    this.lastNameInput     = page.locator('[data-test="lastName"]');
    this.postalCodeInput   = page.locator('[data-test="postalCode"]');
    this.continueButton    = page.locator('[data-test="continue"]');

    // Step 2 — overview
    this.finishButton      = page.locator('[data-test="finish"]');

    // Confirmation
    this.confirmationHeader = page.locator('.complete-header');
  }

  /** Navigate to the cart. */
  async goToCart() {
    await this.cartIcon.click();
  }

  /** Click the Checkout button on the cart page. */
  async startCheckout() {
    await this.checkoutButton.click();
  }

  /**
   * Fill the customer information form and continue.
   * @param {string} firstName
   * @param {string} lastName
   * @param {string} zip
   */
  async fillShippingInfo(firstName, lastName, zip) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(zip);
    await this.continueButton.click();
  }

  /** Complete the order on the overview page. */
  async finishOrder() {
    await this.finishButton.click();
  }

  /** Return the confirmation header text. */
  async getConfirmationText() {
    return this.confirmationHeader.textContent();
  }
}

module.exports = { CheckoutPage };