/**
 * Test Data Loader Utility
 * Loads and provides typed access to test data from JSON fixtures
 */

import * as fs from 'fs';
import * as path from 'path';
import logger from './logger';

/**
 * Test user data interface
 */
export interface TestUserData {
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
}

export interface InvalidTestUser {
  name: string;
  email: string;
  password: string;
}

export interface TestDataFile {
  users: TestUserData[];
  invalidUsers: InvalidTestUser[];
}

/**
 * Test Data Loader class
 * Provides methods to load and access test data from JSON files
 */
class TestDataLoader {
  private data: TestDataFile | null = null;
  private dataPath: string;

  constructor(dataDir: string = path.join(process.cwd(), 'test-data')) {
    this.dataPath = dataDir;
  }

  /**
   * Load test data from users.json
   */
  private loadData(): TestDataFile {
    if (this.data) return this.data;

    const filePath = path.join(this.dataPath, 'users.json');
    
    if (!fs.existsSync(filePath)) {
      logger.warn(`Test data file not found: ${filePath}, using defaults`);
      return this.getDefaultData();
    }

    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      this.data = JSON.parse(raw) as TestDataFile;
      logger.debug('Test data loaded successfully', { path: filePath, userCount: this.data.users.length });
      return this.data;
    } catch (error) {
      logger.error(`Failed to load test data: ${(error as Error).message}`);
      return this.getDefaultData();
    }
  }

  /**
   * Get default test data as fallback
   */
  private getDefaultData(): TestDataFile {
    return {
      users: [
        {
          name: 'Test User',
          email: 'testuser@test.com',
          password: 'TestPass123!',
          title: 'Mr',
          birthDay: '15',
          birthMonth: '6',
          birthYear: '1990',
          firstName: 'Test',
          lastName: 'User',
          company: 'Test Company Inc',
          address1: '123 Test Street',
          address2: 'Suite 100',
          country: 'United States',
          state: 'California',
          city: 'San Francisco',
          zipcode: '94102',
          mobileNumber: '1234567890'
        }
      ],
      invalidUsers: [
        { name: '', email: 'invalid-email', password: 'short' }
      ]
    };
  }

  /**
   * Get all valid test users
   */
  getUsers(): TestUserData[] {
    return this.loadData().users;
  }

  /**
   * Get a specific user by index
   */
  getUser(index: number = 0): TestUserData {
    const users = this.getUsers();
    if (index >= users.length) {
      logger.warn(`User index ${index} out of range, using first user`);
      return users[0];
    }
    return users[index];
  }

  /**
   * Get a random user from the test data
   */
  getRandomUser(): TestUserData {
    const users = this.getUsers();
    const index = Math.floor(Math.random() * users.length);
    return users[index];
  }

  /**
   * Get a user by name
   */
  getUserByName(name: string): TestUserData | undefined {
    return this.getUsers().find(u => u.name.toLowerCase() === name.toLowerCase());
  }

  /**
   * Get invalid test users for negative testing
   */
  getInvalidUsers(): InvalidTestUser[] {
    return this.loadData().invalidUsers;
  }

  /**
   * Get login credentials from environment variables or test data
   * Priority: ENV vars > test data file
   */
  getLoginCredentials(): { email: string; password: string } {
    const envEmail = process.env.TEST_USER_EMAIL;
    const envPassword = process.env.TEST_USER_PASSWORD;

    if (envEmail && envPassword) {
      logger.debug('Using login credentials from environment variables');
      return { email: envEmail, password: envPassword };
    }

    const user = this.getUser(0);
    logger.debug('Using login credentials from test data file');
    return { email: user.email, password: user.password };
  }
}

// Singleton instance
const testDataLoader = new TestDataLoader();

export { TestDataLoader, testDataLoader };
export default testDataLoader;
