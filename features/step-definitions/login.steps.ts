import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../src/support/world';
import { logger } from '../../src/utils/logger';

const log = logger.child('LoginSteps');

/**
 * Login Step Definitions
 * Step definitions for login/logout functionality
 * Target: https://www.saucedemo.com
 * 
 * Valid users: standard_user, problem_user, performance_glitch_user
 * Locked user: locked_out_user
 * All passwords: secret_sauce
 */

// ==================== WHEN Steps ====================

When('I enter valid email and password', async function (this: CustomWorld) {
  // Get credentials from env vars or test data
  const credentials = this.getLoginCredentials();
  
  await this.loginPage.enterLoginCredentials(credentials.email, credentials.password);
  log.step('Entered valid login credentials');
});

When('I enter invalid email {string} and password {string}', async function (
  this: CustomWorld, 
  email: string, 
  password: string
) {
  await this.loginPage.enterLoginCredentials(email, password);
  log.step(`Entered invalid credentials - Username: ${email}`);
});

When('I click "Login" button without entering credentials', async function (this: CustomWorld) {
  await this.loginPage.clickLoginButton();
  log.click('Login without credentials');
});

// ==================== THEN Steps ====================

Then('I verify user is navigated to login page', async function (this: CustomWorld) {
  const url = this.page.url();
  expect(url).toContain('saucedemo.com');
  
  const isLoginVisible = await this.loginPage.isLoginSectionVisible();
  expect(isLoginVisible).toBeTruthy();
  log.pass('User navigated to login page');
});

Then('I verify login form shows validation error', async function (this: CustomWorld) {
  // SauceDemo shows error when submitting empty form
  const errorVisible = await this.loginPage.isLoginErrorDisplayed();
  expect(errorVisible).toBeTruthy();
  log.pass('Form validation error displayed');
});

Then('I verify login error message is visible', async function (this: CustomWorld) {
  const errorVisible = await this.loginPage.isLoginErrorDisplayed();
  expect(errorVisible).toBeTruthy();
  
  const errorText = await this.loginPage.getErrorMessage();
  log.pass(`Login error: ${errorText}`);
});
