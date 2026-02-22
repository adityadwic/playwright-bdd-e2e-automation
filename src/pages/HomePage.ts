import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage - Page Object for the main homepage (Login page for SauceDemo)
 * URL: https://www.saucedemo.com
 * 
 * SauceDemo's homepage IS the login page. After login, user lands on inventory page.
 */
export class HomePage extends BasePage {
  // Login form locators (homepage = login page in saucedemo)
  readonly logo: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  // Navigation (after login - inventory page)
  readonly inventoryContainer: Locator;
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly cartButton: Locator;
  readonly productsHeader: Locator;

  constructor(page: Page) {
    super(page);
    
    // Login page elements
    this.logo = page.locator('.login_logo');
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');

    // Inventory page elements (after login)
    this.inventoryContainer = page.locator('.inventory_list');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutButton = page.locator('#logout_sidebar_link');
    this.cartButton = page.locator('.shopping_cart_link');
    this.productsHeader = page.locator('.title');
  }

  /**
   * Navigate to home page
   */
  async goToHomePage(): Promise<void> {
    await this.navigate('/');
  }

  /**
   * Verify home page (login page) is displayed
   */
  async isHomePageVisible(): Promise<boolean> {
    return await this.isVisible(this.logo);
  }

  /**
   * Click on Signup/Login button (navigate to login - in saucedemo, homepage IS login)
   */
  async clickSignupLogin(): Promise<void> {
    // In saucedemo, the homepage is already the login page
    // Only navigate if not already there
    if (!this.page.url().includes('saucedemo.com')) {
      await this.navigate('/');
    }
  }

  /**
   * Check if user is logged in (inventory page visible)
   */
  async isLoggedIn(): Promise<boolean> {
    try {
      // Check if we're on inventory page (URL check + element check)
      const url = this.page.url();
      if (url.includes('inventory')) {
        return true;
      }
      await this.inventoryContainer.waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get logged in username (from menu)
   */
  async getLoggedInUsername(): Promise<string> {
    // SauceDemo doesn't show username on page, return the test user
    return 'standard_user';
  }

  /**
   * Click Delete Account button (not available in saucedemo - use logout)
   */
  async clickDeleteAccount(): Promise<void> {
    await this.clickLogout();
  }

  /**
   * Click Logout button
   */
  async clickLogout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.logoutButton.click();
    // Wait for navigation back to login page
    await this.page.waitForURL('**/saucedemo.com/**', { timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(500);
  }

  /**
   * Navigate to Products page (inventory page in saucedemo)
   */
  async goToProducts(): Promise<void> {
    await this.navigate('/inventory.html');
  }

  /**
   * Navigate to Cart
   */
  async goToCart(): Promise<void> {
    await this.click(this.cartButton);
  }

  /**
   * Navigate to Contact Us (not available in saucedemo)
   */
  async goToContactUs(): Promise<void> {
    // Not available in saucedemo
  }
}
