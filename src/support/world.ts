import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';
import { getEnvironmentConfig, getBrowserConfig, IEnvironmentConfig } from '../config/environments';
import { 
  HomePage, 
  LoginPage, 
  SignupPage, 
  AccountPage,
  ProductsPage,
  ProductDetailPage,
  CartPage
} from '../pages';
import { logger } from '../utils/logger';
import { testDataLoader, TestUserData } from '../utils/test-data-loader';
import { ApiHelper } from '../utils/api-helper';

/**
 * Custom Test Data Interface
 */
export interface TestData {
  user: {
    name: string;
    email: string;
    password: string;
    title: 'Mr' | 'Mrs';
    birthDay: string;
    birthMonth: string;
    birthYear: string;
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
  };
  searchTerm?: string;
  addedProducts?: string[];
}

/**
 * Custom Cucumber World
 * Contains browser instance, page objects, shared test data, and utilities
 */
export class CustomWorld extends World {
  // Browser and Page
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  // Page Objects
  homePage!: HomePage;
  loginPage!: LoginPage;
  signupPage!: SignupPage;
  accountPage!: AccountPage;
  productsPage!: ProductsPage;
  productDetailPage!: ProductDetailPage;
  cartPage!: CartPage;

  // API Helper
  apiHelper!: ApiHelper;

  // Logger (named 'testLogger' to avoid conflict with Cucumber World's built-in 'log')
  testLogger = logger.child('World');

  // Test Data (loaded from test-data/users.json)
  testData: TestData;

  // Configuration
  config: IEnvironmentConfig;

  constructor(options: IWorldOptions) {
    super(options);
    
    // Load test data from JSON file
    const defaultUser = testDataLoader.getUser(0);
    this.config = getEnvironmentConfig();
    
    this.testData = {
      user: {
        name: defaultUser.name,
        email: defaultUser.email,
        password: defaultUser.password,
        title: defaultUser.title,
        birthDay: defaultUser.birthDay,
        birthMonth: defaultUser.birthMonth,
        birthYear: defaultUser.birthYear,
        firstName: defaultUser.firstName,
        lastName: defaultUser.lastName,
        company: defaultUser.company,
        address1: defaultUser.address1,
        address2: defaultUser.address2,
        country: defaultUser.country,
        state: defaultUser.state,
        city: defaultUser.city,
        zipcode: defaultUser.zipcode,
        mobileNumber: defaultUser.mobileNumber
      }
    };
  }

  /**
   * Initialize browser and page objects
   */
  async init(): Promise<void> {
    const browserConfig = getBrowserConfig();
    const browserType = process.env.BROWSER || 'chromium';

    // Launch browser based on configuration
    switch (browserType) {
      case 'firefox':
        this.browser = await firefox.launch({
          headless: browserConfig.headless,
          slowMo: browserConfig.slowMo
        });
        break;
      case 'webkit':
        this.browser = await webkit.launch({
          headless: browserConfig.headless,
          slowMo: browserConfig.slowMo
        });
        break;
      default:
        this.browser = await chromium.launch({
          headless: browserConfig.headless,
          slowMo: browserConfig.slowMo
        });
    }

    // Create context with viewport and options
    this.context = await this.browser.newContext({
      viewport: browserConfig.viewport,
      ignoreHTTPSErrors: true,
      recordVideo: process.env.RECORD_VIDEO === 'true' 
        ? { dir: 'videos/' } 
        : undefined
    });

    // Create page
    this.page = await this.context.newPage();

    // Initialize page objects
    this.initPageObjects();

    // Initialize API helper
    this.apiHelper = new ApiHelper(this.config.baseUrl);

    this.testLogger.debug('Browser and page objects initialized', { browser: browserType });
  }

  /**
   * Initialize all page objects
   */
  private initPageObjects(): void {
    this.homePage = new HomePage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.signupPage = new SignupPage(this.page);
    this.accountPage = new AccountPage(this.page);
    this.productsPage = new ProductsPage(this.page);
    this.productDetailPage = new ProductDetailPage(this.page);
    this.cartPage = new CartPage(this.page);
  }

  /**
   * Take screenshot for reports
   */
  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true
    });
  }

  /**
   * Cleanup browser resources
   */
  async cleanup(): Promise<void> {
    try {
      if (this.apiHelper) {
        await this.apiHelper.dispose();
      }
    } catch {
      // API helper might not have been initialized
    }

    if (this.page) {
      await this.page.close();
    }
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

  /**
   * Generate unique email for testing
   */
  generateUniqueEmail(prefix: string = 'testuser'): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `${prefix}_${timestamp}_${random}@test.com`;
  }

  /**
   * Generate random string
   */
  generateRandomString(length: number = 8): string {
    return Math.random().toString(36).substring(2, length + 2);
  }

  /**
   * Get a specific user from loaded test data
   */
  getTestUser(index: number = 0): TestUserData {
    return testDataLoader.getUser(index);
  }

  /**
   * Get login credentials (from env vars or test data)
   */
  getLoginCredentials(): { email: string; password: string } {
    return testDataLoader.getLoginCredentials();
  }
}

setWorldConstructor(CustomWorld);
