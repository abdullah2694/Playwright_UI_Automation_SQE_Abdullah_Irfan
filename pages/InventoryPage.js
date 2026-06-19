/**
 * InventoryPage — Page Object Model for the SauceDemo products/inventory screen.
 */
class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.productItems     = page.locator('.inventory_item');
    this.productPrices    = page.locator('.inventory_item_price');
    this.cartBadge        = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('select.product_sort_container');
    this.burgerMenu       = page.locator('#react-burger-menu-btn');
    this.logoutLink       = page.locator('#logout_sidebar_link');
    this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
  }

  /** Add the first N items to the cart by clicking their Add to Cart buttons. */
  async addItemsToCart(count) {
    const buttons = await this.addToCartButtons.all();
    for (let i = 0; i < count && i < buttons.length; i++) {
      await buttons[i].click();
    }
  }

  /** Sort products using the sort dropdown. */
async sortBy(value) {
  await this.sortDropdown.selectOption(value);
}

  /** Return all visible price strings (e.g. ["$7.99", "$9.99"]). */
  async getPrices() {
    return this.productPrices.allTextContents();
  }

  /** Open the burger/side menu. */
  async openBurgerMenu() {
    await this.burgerMenu.click();
  }

  /** Click the Logout link (burger menu must be open first). */
  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };