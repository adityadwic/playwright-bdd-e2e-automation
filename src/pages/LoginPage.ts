import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage - Page Object for Login functionality
 * URL: https://www.saucedemo.com (login page is the homepage)
 * 
 * SauceDemo valid users:
 * - standard_user / secret_sauce
 * - locked_out_user / secret_sauce
 * - problem_user / secret_sauce
 * - performance_glitch_user / secret_sauce
 */
export class LoginPage extends BasePage {
  // Login Locators
  readonly loginHeader: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Signup Locators (not available in saucedemo — stubs for compatibility)
  readonly newUserSignupHeader: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // Login
    this.loginHeader = page.locator('.login_logo');
    this.loginEmailInput = page.locator('#user-name');
    this.loginPasswordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.loginErrorMessage = page.locator('[data-test="error"]');

    // Signup stubs (saucedemo has no signup)
    this.newUserSignupHeader = page.locator('.login_logo');
    this.signupNameInput = page.locator('#user-name');
    this.signupEmailInput = page.locator('#user-name');
    this.signupButton = page.locator('#login-button');
    this.signupErrorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigate to login page
   */
  async goToLoginPage(): Promise<void> {
    await this.navigate('/');
  }

  /**
   * Verify New User Signup section is visible (login page in saucedemo)
   */
  async isNewUserSignupVisible(): Promise<boolean> {
    return await this.isVisible(this.loginHeader);
  }

  /**
   * Verify Login section is visible
   */
  async isLoginSectionVisible(): Promise<boolean> {
    return await this.isVisible(this.loginHeader);
  }

  /**
   * Enter signup name and email (login in saucedemo)
   */
  async enterSignupDetails(name: string, email: string): Promise<void> {
    await this.type(this.loginEmailInput, email);
  }

  /**
   * Click Signup button (login in saucedemo)
   */
  async clickSignupButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Perform complete signup initiation (login in saucedemo)
   */
  async initiateSignup(name: string, email: string): Promise<void> {
    await this.enterSignupDetails(name, email);
    await this.clickSignupButton();
  }

  /**
   * Enter login credentials
   */
  async enterLoginCredentials(email: string, password: string): Promise<void> {
    await this.type(this.loginEmailInput, email);
    await this.type(this.loginPasswordInput, password);
  }

  /**
   * Click Login button
   */
  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
    // After clicking login, saucedemo navigates to inventory or shows error
    // Wait briefly for either outcome
    await this.page.waitForTimeout(500);
  }

  /**
   * Perform complete login
   */
  async login(email: string, password: string): Promise<void> {
    await this.enterLoginCredentials(email, password);
    await this.clickLoginButton();
  }

  /**
   * Check if login error is displayed
   */
  async isLoginErrorDisplayed(): Promise<boolean> {
    return await this.isVisible(this.loginErrorMessage);
  }

  /**
   * Check if signup error is displayed (uses login error in saucedemo)
   */
  async isSignupErrorDisplayed(): Promise<boolean> {
    return await this.isVisible(this.loginErrorMessage);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.loginErrorMessage);
  }
}
