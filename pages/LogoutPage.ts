import { Locator, Page } from "@playwright/test";
import { HomePage } from "./HomePage";

export class LogoutPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Account Logout", exact: true });
    this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
  }

  /**
   * Verifies that logout succeeded.
   * @returns Promise<boolean>
   */
  async isLogoutPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /**
   * Continues to the home page.
   * @returns Promise<HomePage>
   */
  async clickContinue(): Promise<HomePage> {
    await this.continueLink.click();
    return new HomePage(this.page);
  }
}
