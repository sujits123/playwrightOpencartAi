import { Locator, Page } from "@playwright/test";
import { RegisterPage } from "./RegisterPage";
import { LoginPage } from "./LoginPage";
import { LogoutPage } from "./LogoutPage";
import { SearchPage } from "./SearchPage";

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly accountLink: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly logoutLink: Locator;
  private readonly searchField: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountLink = page.locator('a[href*="account/account"]').first();
    this.registerLink = page.locator("#top-links").getByRole("link", { name: "Register", exact: true });
    this.loginLink = page.locator("#top-links").getByRole("link", { name: "Login", exact: true });
    this.logoutLink = page.locator("#top-links").getByRole("link", { name: "Logout", exact: true });
    this.searchField = page.getByRole("textbox", { name: "Search", exact: true });
    this.searchButton = page.getByRole("button", { name: "" });
  }

  /**
   * Opens the My Account menu.
   */
  async openAccountMenu(): Promise<void> {
    await this.accountLink.click();
  }

  /**
   * Opens the registration page.
   * @returns Promise<RegisterPage>
   */
  async clickRegister(): Promise<RegisterPage> {
    await this.openAccountMenu();
    await this.registerLink.click();
    return new RegisterPage(this.page);
  }

  /**
   * Opens the login page.
   * @returns Promise<LoginPage>
   */
  async clickLogin(): Promise<LoginPage> {
    await this.openAccountMenu();
    await this.loginLink.click();
    return new LoginPage(this.page);
  }

  /**
   * Opens the logout action.
   * @returns Promise<LogoutPage>
   */
  async clickLogout(): Promise<LogoutPage> {
    await this.openAccountMenu();
    await this.logoutLink.click();
    return new LogoutPage(this.page);
  }

  /**
   * Searches for a product.
   * @param productName - Product name to search for
   * @returns Promise<SearchPage>
   */
  async searchProduct(productName: string): Promise<SearchPage> {
    await this.searchField.fill(productName);
    await this.searchButton.click();
    return new SearchPage(this.page);
  }

}
