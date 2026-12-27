import { Locator, Page } from "@playwright/test";
import { ProductPage } from "./ProductPage";

export class SearchPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Search - MacBook", exact: true });
  }

  /**
   * Verifies that search results are displayed.
   * @returns Promise<boolean>
   */
  async isSearchPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /**
   * Opens the matching MacBook product details.
   * @param productName - Product name to open
   * @returns Promise<ProductPage>
   */
  async openProduct(productName: string): Promise<ProductPage> {
    await this.page
      .getByRole("heading", { name: productName, exact: true })
      .getByRole("link")
      .click();
    return new ProductPage(this.page);
  }
}
