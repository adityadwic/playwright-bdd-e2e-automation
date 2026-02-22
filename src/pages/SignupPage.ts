import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * User data interface for signup form
 * Note: SauceDemo doesn't have signup — this is kept for interface compatibility
 */
export interface UserSignupData {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  newsletter: boolean;
  specialOffers: boolean;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/**
 * SignupPage - Page Object for Checkout Information form (SauceDemo equivalent)
 * URL: https://www.saucedemo.com/checkout-step-one.html
 * 
 * SauceDemo doesn't have signup, so we repurpose this as the Checkout page
 * which collects user information (first name, last name, zip code)
 */
export class SignupPage extends BasePage {
  // Header
  readonly accountInfoHeader: Locator;

  // Title (not available in saucedemo)
  readonly titleMr: Locator;
  readonly titleMrs: Locator;

  // Personal Information mapped to checkout fields
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;

  // Date of Birth (not available)
  readonly birthDaySelect: Locator;
  readonly birthMonthSelect: Locator;
  readonly birthYearSelect: Locator;

  // Checkboxes (not available)
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;

  // Address Information mapped to checkout fields
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;

  // Submit Button
  readonly createAccountButton: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.accountInfoHeader = page.locator('.title');

    // Title (stubs)
    this.titleMr = page.locator('#first-name');
    this.titleMrs = page.locator('#first-name');

    // Personal Information (checkout fields)
    this.nameInput = page.locator('#first-name');
    this.emailInput = page.locator('#last-name');
    this.passwordInput = page.locator('#postal-code');

    // Date of Birth (stubs)
    this.birthDaySelect = page.locator('#postal-code');
    this.birthMonthSelect = page.locator('#postal-code');
    this.birthYearSelect = page.locator('#postal-code');

    // Checkboxes (stubs)
    this.newsletterCheckbox = page.locator('#first-name');
    this.specialOffersCheckbox = page.locator('#first-name');

    // Address Information - map to checkout fields
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.companyInput = page.locator('#postal-code');
    this.address1Input = page.locator('#postal-code');
    this.address2Input = page.locator('#postal-code');
    this.countrySelect = page.locator('#postal-code');
    this.stateInput = page.locator('#postal-code');
    this.cityInput = page.locator('#postal-code');
    this.zipcodeInput = page.locator('#postal-code');
    this.mobileNumberInput = page.locator('#postal-code');

    // Submit Button
    this.createAccountButton = page.locator('[data-test="continue"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  /**
   * Verify Account Information page is visible
   */
  async isAccountInfoVisible(): Promise<boolean> {
    return await this.isVisible(this.accountInfoHeader);
  }

  /**
   * Select title (Mr/Mrs) - no-op in saucedemo
   */
  async selectTitle(_title: 'Mr' | 'Mrs'): Promise<void> {
    // Not available in saucedemo
  }

  /**
   * Fill personal information section
   */
  async fillPersonalInfo(name: string, _password: string): Promise<void> {
    // Map to checkout fields
    await this.type(this.firstNameInput, name.split(' ')[0] || name);
    await this.type(this.lastNameInput, name.split(' ')[1] || 'User');
    await this.type(this.zipcodeInput, '12345');
  }

  /**
   * Fill date of birth - no-op in saucedemo
   */
  async fillDateOfBirth(_day: string, _month: string, _year: string): Promise<void> {
    // Not available in saucedemo
  }

  /**
   * Select newsletter checkbox - no-op
   */
  async selectNewsletter(): Promise<void> {
    // Not available in saucedemo
  }

  /**
   * Select special offers checkbox - no-op
   */
  async selectSpecialOffers(): Promise<void> {
    // Not available in saucedemo
  }

  /**
   * Fill address information (checkout info in saucedemo)
   */
  async fillAddressInfo(
    firstName: string,
    lastName: string,
    _company: string,
    _address1: string,
    _address2: string,
    _country: string,
    _state: string,
    _city: string,
    zipcode: string,
    _mobileNumber: string
  ): Promise<void> {
    await this.type(this.firstNameInput, firstName);
    await this.type(this.lastNameInput, lastName);
    await this.type(this.zipcodeInput, zipcode);
  }

  /**
   * Click Create Account / Continue button
   */
  async clickCreateAccount(): Promise<void> {
    await this.click(this.continueButton);
  }

  /**
   * Complete the entire signup form (checkout form in saucedemo)
   */
  async completeSignupForm(userData: UserSignupData): Promise<void> {
    await this.type(this.firstNameInput, userData.firstName);
    await this.type(this.lastNameInput, userData.lastName);
    await this.type(this.zipcodeInput, userData.zipcode);
    await this.click(this.continueButton);
  }
}
