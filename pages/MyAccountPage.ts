import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.locator("#content").getByRole("heading", { name: "My Account", exact: true });
  }

  /**
   * Verifies that the My Account page is displayed.
   * @returns Promise<boolean>
   */
  async isMyAccountPageExists(): Promise<boolean> {
    try {
      await this.heading.waitFor({ state: "visible", timeout: 30_000 });
      return await this.heading.isVisible();
    } catch (error) {
      console.log(`Error checking my account page: ${error}`);
      return false;
    }
  }
}
