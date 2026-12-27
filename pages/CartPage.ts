import { Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Shopping Cart", exact: false });
  }

  /**
   * Verifies that the shopping cart page is displayed.
   * @returns Promise<boolean>
   */
  async isCartPageExists(): Promise<boolean> {
    try {
      await this.heading.waitFor({ state: "visible", timeout: 30_000 });
      return await this.heading.isVisible();
    } catch (error) {
      console.log(`Error checking cart page: ${error}`);
      return false;
    }
  }

  /**
   * Verifies that the expected product is in the cart.
   * @param productName - Product name to verify
   * @returns Promise<boolean>
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const row = this.page.getByRole("row").filter({ hasText: productName });
    try {
      await row.waitFor({ state: "visible", timeout: 30_000 });
      return await row.isVisible();
    } catch (error) {
      console.log(`Error checking product in cart: ${error}`);
      return false;
    }
  }

  /**
   * Gets the cart quantity for the expected product.
   * @param productName - Product name to find
   * @returns Promise<string>
   */
  async getQuantity(productName: string): Promise<string> {
    const row = this.page.getByRole("row").filter({ hasText: productName });
    return await row.getByRole("textbox").inputValue();
  }

  /**
   * Gets the unit price for the expected product.
   * @param productName - Product name to find
   * @returns Promise<string[]>
   */
  async getUnitPrice(productName: string): Promise<string[]> {
    const row = this.page.getByRole("row").filter({ hasText: productName });
    return await row.getByRole("cell").allTextContents();
  }

  /**
   * Gets the displayed cart total.
   * @returns Promise<string>
   */
  async getCartTotal(): Promise<string> {
    const totalRow = this.page.getByRole("row").filter({ hasText: "Total:" }).last();
    return await totalRow.innerText();
  }
}
