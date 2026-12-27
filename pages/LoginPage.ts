import { Locator, Page } from "@playwright/test";
import { MyAccountPage } from "./MyAccountPage";

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Returning Customer", exact: true });
    this.emailField = page.getByRole("textbox", { name: "E-Mail Address", exact: true });
    this.passwordField = page.getByRole("textbox", { name: "Password", exact: true });
    this.loginButton = page.getByRole("button", { name: "Login", exact: true });
  }

  /**
   * Verifies that the login page is displayed.
   * @returns Promise<boolean>
   */
  async isLoginPageExists(): Promise<boolean> {
    try {
      await this.heading.waitFor({ state: "visible", timeout: 30_000 });
      return await this.heading.isVisible();
    } catch (error) {
      console.log(`Error checking login page: ${error}`);
      return false;
    }
  }

  /**
   * Logs in with customer credentials.
   * @param email - Customer email
   * @param password - Customer password
   * @returns Promise<MyAccountPage>
   */
  async login(email: string, password: string): Promise<MyAccountPage> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    return new MyAccountPage(this.page);
  }
}
