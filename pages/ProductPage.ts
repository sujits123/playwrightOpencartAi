import { Locator, Page } from "@playwright/test";
import { CartPage } from "./CartPage";

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;
  private readonly successAlert: Locator;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.locator("#content").getByRole("heading", { name: "MacBook", exact: true });
    this.quantityField = page.getByRole("textbox", { name: "Qty", exact: true });
    this.addToCartButton = page.getByRole("button", { name: "Add to Cart", exact: true });
    this.successAlert = page.getByText(/Success: You have added MacBook to your shopping cart!/);
    this.cartLink = page.locator('a[href*="checkout/cart"]').first();
  }

  /**
   * Verifies that the product page is displayed.
   * @returns Promise<boolean>
   */
  async isProductPageExists(): Promise<boolean> {
    await this.heading.waitFor({ state: "visible", timeout: 30_000 });
    return await this.heading.isVisible();
  }

  /**
   * Adds the product to the cart.
   * @param quantity - Quantity to add
   * @returns Promise<void>
   */
  async addToCart(quantity: string): Promise<void> {
    await this.quantityField.fill(quantity);
    await this.addToCartButton.click();
  }

  /**
   * Verifies that the product-added alert is visible.
   * @returns Promise<boolean>
   */
  async isSuccessAlertExists(): Promise<boolean> {
    await this.successAlert.waitFor({ state: "visible", timeout: 30_000 });
    return await this.successAlert.isVisible();
  }

  /**
   * Opens the shopping cart.
   * @returns Promise<CartPage>
   */
  async openCart(): Promise<CartPage> {
    await this.cartLink.click();
    return new CartPage(this.page);
  }
}
