import { Locator, Page } from "@playwright/test";
import { MyAccountPage } from "./MyAccountPage";

export class AccountSuccessPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true });
    this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
  }

  /**
   * Verifies that registration succeeded.
   * @returns Promise<boolean>
   */
  async isAccountCreatedExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /**
   * Continues to the account page.
   * @returns Promise<MyAccountPage>
   */
  async clickContinue(): Promise<MyAccountPage> {
    await this.continueLink.click();
    return new MyAccountPage(this.page);
  }
}
