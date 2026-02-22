import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../../src/support/world';
import { logger } from '../../src/utils/logger';

const log = logger.child('CommonSteps');

/**
 * Common Step Definitions
 * Reusable step definitions for navigation and general assertions
 * Target: https://www.saucedemo.com
 */

// ==================== GIVEN Steps ====================

Given('I launch the browser', async function (this: CustomWorld) {
  // Browser is already launched in hooks.ts Before hook
  // This step is for documentation clarity in feature files
  log.browser('Browser launched');
});

Given('I navigate to the application', async function (this: CustomWorld) {
  const url = this.config.baseUrl;
  await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  log.navigate(url);
});

Given('I navigate to {string}', async function (this: CustomWorld, url: string) {
  await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  log.navigate(url);
});

// ==================== WHEN Steps ====================

When('I login with valid credentials', async function (this: CustomWorld) {
  const credentials = this.getLoginCredentials();
  await this.loginPage.enterLoginCredentials(credentials.email, credentials.password);
  await this.loginPage.clickLoginButton();
  // Wait for navigation to inventory page
  await this.page.waitForURL('**/inventory.html', { timeout: 10000 });
  log.step('Logged in with valid credentials');
});

When('I click on {string} button', async function (this: CustomWorld, buttonText: string) {
  const buttonMap: Record<string, () => Promise<void>> = {
    'Signup / Login': () => this.homePage.clickSignupLogin(),
    'Delete Account': () => this.homePage.clickDeleteAccount(),
    'Logout': () => this.homePage.clickLogout(),
    'Products': async () => {
      await this.homePage.goToProducts();
    },
  };

  const action = buttonMap[buttonText];
  if (action) {
    await action();
  } else {
    // Generic button click
    const button = this.page.locator(`button:has-text("${buttonText}"), a:has-text("${buttonText}")`);
    await button.click();
  }
  log.click(`button: ${buttonText}`);
});

When('I click {string} button', async function (this: CustomWorld, buttonText: string) {
  const buttonMap: Record<string, () => Promise<void>> = {
    'Signup': () => this.loginPage.clickSignupButton(),
    'Login': () => this.loginPage.clickLoginButton(),
    'Create Account': () => this.signupPage.clickCreateAccount(),
    'Continue': () => this.accountPage.clickContinueAfterCreation(),
    'Continue Shopping': () => this.productsPage.clickContinueShopping(),
    'View Cart': async () => {
      await this.productsPage.clickViewCart();
    },
  };

  const action = buttonMap[buttonText];
  if (action) {
    await action();
  } else {
    // Generic button click
    const button = this.page.locator(`button:has-text("${buttonText}"), a:has-text("${buttonText}")`);
    await button.click();
  }
  log.click(`button: ${buttonText}`);
});

// ==================== THEN Steps ====================

Then('I verify that home page is visible successfully', async function (this: CustomWorld) {
  const isVisible = await this.homePage.isHomePageVisible();
  expect(isVisible).toBeTruthy();
  log.pass('Home page is visible');
});

Then('I verify {string} is visible', async function (this: CustomWorld, text: string) {
  const textMap: Record<string, () => Promise<boolean>> = {
    'New User Signup!': () => this.loginPage.isNewUserSignupVisible(),
    'Login to your account': () => this.loginPage.isLoginSectionVisible(),
  };

  const checker = textMap[text];
  if (checker) {
    const isVisible = await checker();
    expect(isVisible).toBeTruthy();
  } else {
    // Generic text visibility check
    const element = this.page.locator(`text="${text}"`);
    await expect(element).toBeVisible({ timeout: 10000 });
  }
  log.pass(`Text visible: "${text}"`);
});

Then('I verify that {string} is visible', async function (this: CustomWorld, text: string) {
  const textMap: Record<string, () => Promise<boolean>> = {
    'ENTER ACCOUNT INFORMATION': () => this.signupPage.isAccountInfoVisible(),
    'ACCOUNT CREATED!': () => this.accountPage.isAccountCreatedVisible(),
    'ACCOUNT DELETED!': () => this.accountPage.isAccountDeletedVisible(),
  };

  const checker = textMap[text];
  if (checker) {
    const isVisible = await checker();
    expect(isVisible).toBeTruthy();
  } else {
    // Generic text visibility check
    const element = this.page.locator(`text="${text}"`);
    await expect(element.first()).toBeVisible({ timeout: 10000 });
  }
  log.pass(`Text visible: "${text}"`);
});

Then('I verify that {string} username is visible', async function (this: CustomWorld, expectedText: string) {
  if (expectedText === 'Logged in as') {
    const isLoggedIn = await this.homePage.isLoggedIn();
    expect(isLoggedIn).toBeTruthy();
    log.pass('User logged in - inventory page visible');
  } else {
    const element = this.page.locator(`text="${expectedText}"`);
    await expect(element).toBeVisible({ timeout: 10000 });
  }
});

Then('I verify error message {string} is visible', async function (this: CustomWorld, errorMessage: string) {
  const element = this.page.locator(`[data-test="error"]:has-text("${errorMessage}"), text="${errorMessage}"`);
  await expect(element.first()).toBeVisible({ timeout: 10000 });
  log.step(`Error message visible: "${errorMessage}"`);
});

Then('I verify signup form contains:', async function (this: CustomWorld, dataTable: DataTable) {
  const elements = dataTable.hashes();
  
  for (const row of elements) {
    const elementName = row.element;
    let isVisible = false;
    
    switch (elementName) {
      case 'Name input':
        isVisible = await this.loginPage.signupNameInput.isVisible();
        break;
      case 'Email input':
        isVisible = await this.loginPage.signupEmailInput.isVisible();
        break;
      case 'Signup button':
        isVisible = await this.loginPage.signupButton.isVisible();
        break;
      default: {
        const genericElement = this.page.locator(`[placeholder*="${elementName}"], input[name*="${elementName.toLowerCase()}"]`);
        isVisible = await genericElement.first().isVisible().catch(() => false);
      }
    }
    
    expect(isVisible).toBeTruthy();
    log.pass(`Element visible: ${elementName}`);
  }
});
