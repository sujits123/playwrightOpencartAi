import { Locator, Page } from "@playwright/test";
import { AccountSuccessPage } from "./AccountSuccessPage";

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly passwordConfirmField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Register Account", exact: true });
    this.firstNameField = page.getByPlaceholder("First Name");
    this.lastNameField = page.getByPlaceholder("Last Name");
    this.emailField = page.getByPlaceholder("E-Mail");
    this.telephoneField = page.getByPlaceholder("Telephone");
    this.passwordField = page.getByPlaceholder("Password", { exact: true });
    this.passwordConfirmField = page.getByPlaceholder("Password Confirm", { exact: true });
    this.privacyPolicyCheckbox = page.getByRole("checkbox");
    this.continueButton = page.getByRole("button", { name: "Continue", exact: true });
  }

  /**
   * Verifies that the registration page is displayed.
   * @returns Promise<boolean>
   */
  async isRegisterPageExists(): Promise<boolean> {
    try {
      await this.heading.waitFor({ state: "visible", timeout: 30_000 });
      return await this.heading.isVisible();
    } catch (error) {
      console.log(`Error checking register page: ${error}`);
      return false;
    }
  }

  /**
   * Registers a new customer.
   * @param firstName - Customer first name
   * @param lastName - Customer last name
   * @param email - Customer email
   * @param telephone - Customer telephone
   * @param password - Customer password
   * @returns Promise<AccountSuccessPage>
   */
  async register(
    firstName: string,
    lastName: string,
    email: string,
    telephone: string,
    password: string,
  ): Promise<AccountSuccessPage> {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.emailField.fill(email);
    await this.telephoneField.fill(telephone);
    await this.passwordField.fill(password);
    await this.passwordConfirmField.fill(password);
    await this.privacyPolicyCheckbox.check();
    await this.continueButton.click();
    return new AccountSuccessPage(this.page);
  }
}
