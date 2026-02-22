import { Page, Locator, expect } from '@playwright/test';
import { getEnvironmentConfig, IEnvironmentConfig } from '../config/environments';
import logger from '../utils/logger';

/**
 * BasePage - Abstract base class for all page objects
 * Provides common functionality for page interactions
 */
export abstract class BasePage {
  protected page: Page;
  protected config: IEnvironmentConfig;
  protected log = logger.child('BasePage');

  constructor(page: Page) {
    this.page = page;
    this.config = getEnvironmentConfig();
  }

  /**
   * Navigate to a URL
   */
  async navigate(path: string = ''): Promise<void> {
    const url = `${this.config.baseUrl}${path}`;
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for page to fully load
   * Uses 'load' event instead of 'networkidle' for better performance
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('load');
  }

  /**
   * Wait for DOM content to be loaded (faster than full page load)
   */
  async waitForDOMReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Click an element
   */
  async click(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Type text into an input field
   */
  async type(locator: Locator, text: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Select from dropdown by value
   */
  async selectByValue(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.selectOption({ value });
  }

  /**
   * Select from dropdown by visible text
   */
  async selectByText(locator: Locator, text: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.selectOption({ label: text });
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get text content of an element
   */
  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) || '';
  }

  /**
   * Check a checkbox
   */
  async check(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    if (!(await locator.isChecked())) {
      await locator.check();
    }
  }

  /**
   * Uncheck a checkbox
   */
  async uncheck(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    if (await locator.isChecked()) {
      await locator.uncheck();
    }
  }

  /**
   * Wait for element to contain text
   */
  async waitForText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text, { timeout: this.config.timeout });
  }

  /**
   * Scroll to element
   */
  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true
    });
  }

  /**
   * Wait for specified time (use sparingly)
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Handle any consent/cookie dialogs if present
   */
  async handleConsentDialog(): Promise<void> {
    // SauceDemo doesn't have consent dialogs — no-op
  }
}
