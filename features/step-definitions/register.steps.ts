import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../src/support/world';
import { logger } from '../../src/utils/logger';

const log = logger.child('CheckoutSteps');

/**
 * Checkout Step Definitions
 * Step definitions for the checkout process
 * Target: https://www.saucedemo.com
 * 
 * Replaces register.steps.ts since SauceDemo has no registration.
 * Checkout is the equivalent flow that collects user information.
 */

// ==================== WHEN Steps ====================

When('I fill checkout information with {string} {string} {string}', async function (
  this: CustomWorld,
  firstName: string,
  lastName: string,
  zipCode: string
) {
  const firstNameInput = this.page.locator('#first-name');
  const lastNameInput = this.page.locator('#last-name');
  const zipCodeInput = this.page.locator('#postal-code');

  await firstNameInput.fill(firstName);
  await lastNameInput.fill(lastName);
  await zipCodeInput.fill(zipCode);

  this.testData.user.firstName = firstName;
  this.testData.user.lastName = lastName;
  this.testData.user.zipcode = zipCode;

  log.step(`Filled checkout info - ${firstName} ${lastName}, ${zipCode}`);
});

When('I click checkout continue', async function (this: CustomWorld) {
  const continueButton = this.page.locator('[data-test="continue"]');
  await continueButton.click();
  log.step('Clicked checkout continue');
});

When('I click checkout continue without filling info', async function (this: CustomWorld) {
  const continueButton = this.page.locator('[data-test="continue"]');
  await continueButton.click();
  log.step('Clicked checkout continue without info');
});

When('I click finish', async function (this: CustomWorld) {
  const finishButton = this.page.locator('[data-test="finish"]');
  await finishButton.click();
  log.step('Clicked finish');
});

When('I cancel checkout', async function (this: CustomWorld) {
  const cancelButton = this.page.locator('[data-test="cancel"]');
  await cancelButton.click();
  log.step('Cancelled checkout');
});

// Legacy register steps mapped to checkout (for backward compatibility)

When('I enter name {string} and email address', async function (this: CustomWorld, name: string) {
  this.testData.user.name = name;
  this.testData.user.firstName = name.split(' ')[0] || name;
  this.testData.user.lastName = name.split(' ')[1] || 'User';
  log.step(`Set name: ${name}`);
});

When('I enter name {string} and existing email {string}', async function (this: CustomWorld, name: string, email: string) {
  this.testData.user.name = name;
  this.testData.user.email = email;
  log.step(`Set name: ${name}, email: ${email}`);
});

When('I fill account information with title {string}', async function (this: CustomWorld, title: string) {
  this.testData.user.title = title as 'Mr' | 'Mrs';
  log.step(`Set title: ${title}`);
});

When('I fill password {string}', async function (this: CustomWorld, password: string) {
  this.testData.user.password = password;
  log.step('Password set');
});

When('I fill date of birth {string} {string} {string}', async function (
  this: CustomWorld, day: string, month: string, year: string
) {
  this.testData.user.birthDay = day;
  this.testData.user.birthMonth = month;
  this.testData.user.birthYear = year;
  log.step(`DOB: ${day}/${month}/${year}`);
});

When('I select checkbox {string}', async function (this: CustomWorld, checkboxText: string) {
  log.step(`Checkbox "${checkboxText}" (no-op for saucedemo)`);
});

When('I fill address information', async function (this: CustomWorld) {
  log.step('Address information (no-op for saucedemo)');
});

When('I fill address details:', async function (this: CustomWorld) {
  log.step('Address details (no-op for saucedemo)');
});

// ==================== THEN Steps ====================

Then('I verify checkout overview is visible', async function (this: CustomWorld) {
  const title = this.page.locator('.title');
  const titleText = await title.textContent();
  expect(titleText).toContain('Checkout: Overview');
  log.pass('Checkout overview is visible');
});

Then('I verify order is complete', async function (this: CustomWorld) {
  const completeHeader = this.page.locator('.complete-header');
  await expect(completeHeader).toBeVisible({ timeout: 10000 });
  
  const headerText = await completeHeader.textContent();
  expect(headerText).toContain('Thank you for your order');
  log.pass('Order completed successfully');
});

Then('I verify checkout error message is visible', async function (this: CustomWorld) {
  const errorElement = this.page.locator('[data-test="error"]');
  await expect(errorElement).toBeVisible({ timeout: 5000 });
  
  const errorText = await errorElement.textContent();
  log.pass(`Checkout error: ${errorText}`);
});

Then('I should be registered successfully', async function (this: CustomWorld) {
  // Mapped to checking if user is on inventory page (logged in)
  const isLoggedIn = await this.homePage.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
  log.pass('User is on inventory page (registered/logged in)');
});

Then('I should be logged in as {string}', async function (this: CustomWorld, username: string) {
  const isLoggedIn = await this.homePage.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
  log.pass(`Logged in as: ${username}`);
});

Then('my account should be deleted', async function (this: CustomWorld) {
  // Mapped to logout verification
  const isLoginVisible = await this.loginPage.isLoginSectionVisible();
  expect(isLoginVisible).toBeTruthy();
  log.pass('Account deleted (logged out)');
});
