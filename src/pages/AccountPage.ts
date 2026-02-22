import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * AccountPage - Page Object for Checkout Complete page (SauceDemo equivalent)
 * SauceDemo doesn't have Account Created/Deleted — we use checkout completion
 */
export class AccountPage extends BasePage {
  // Checkout Complete
  readonly accountCreatedHeader: Locator;
  readonly accountCreatedContinueButton: Locator;

  // Account Deleted (logout confirmation in saucedemo)
  readonly accountDeletedHeader: Locator;
  readonly accountDeletedContinueButton: Locator;

  // Checkout Overview
  readonly checkoutOverviewHeader: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);

    // Checkout Complete
    this.accountCreatedHeader = page.locator('.complete-header');
    this.accountCreatedContinueButton = page.locator('[data-test="back-to-products"]');

    // Logout / Delete equivalent — login page logo
    this.accountDeletedHeader = page.locator('.login_logo');
    this.accountDeletedContinueButton = page.locator('#login-button');

    // Checkout Overview 
    this.checkoutOverviewHeader = page.locator('.title');
    this.finishButton = page.locator('[data-test="finish"]');
  }

  /**
   * Verify Account Created message is visible (checkout complete)
   */
  async isAccountCreatedVisible(): Promise<boolean> {
    return await this.isVisible(this.accountCreatedHeader);
  }

  /**
   * Click Continue button after account creation (back to products)
   */
  async clickContinueAfterCreation(): Promise<void> {
    await this.click(this.accountCreatedContinueButton);
  }

  /**
   * Verify Account Deleted message is visible (logged out — login page visible)
   */
  async isAccountDeletedVisible(): Promise<boolean> {
    return await this.isVisible(this.accountDeletedHeader);
  }

  /**
   * Click Continue button after account deletion
   */
  async clickContinueAfterDeletion(): Promise<void> {
    // On login page after logout, nothing to click
  }

  /**
   * Get Account Created header text
   */
  async getAccountCreatedText(): Promise<string> {
    return await this.getText(this.accountCreatedHeader);
  }

  /**
   * Get Account Deleted header text
   */
  async getAccountDeletedText(): Promise<string> {
    return await this.getText(this.accountDeletedHeader);
  }
}
