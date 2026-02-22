/**
 * API Helper Utility
 * Provides API-based setup/teardown for faster test execution
 * Use API calls to create test preconditions instead of UI interactions
 */

import { request, APIRequestContext, APIResponse } from 'playwright';
import { getEnvironmentConfig } from '../config/environments';
import logger from './logger';

/**
 * API Helper for test setup and teardown
 * Enables creating test preconditions via API calls for faster execution
 */
export class ApiHelper {
  private context: APIRequestContext | null = null;
  private baseUrl: string;
  private log = logger.child('ApiHelper');

  constructor(baseUrl?: string) {
    const config = getEnvironmentConfig();
    this.baseUrl = baseUrl || config.baseUrl;
  }

  /**
   * Initialize the API request context
   */
  async init(): Promise<void> {
    this.context = await request.newContext({
      baseURL: this.baseUrl,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    this.log.debug('API context initialized', { baseUrl: this.baseUrl });
  }

  /**
   * Get the API request context (creates one if not exists)
   */
  private async getContext(): Promise<APIRequestContext> {
    if (!this.context) {
      await this.init();
    }
    return this.context!;
  }

  /**
   * Perform a GET request
   */
  async get(endpoint: string, params?: Record<string, string>): Promise<APIResponse> {
    const ctx = await this.getContext();
    this.log.debug(`GET ${endpoint}`, params ? { params } : undefined);
    
    return ctx.get(endpoint, { params });
  }

  /**
   * Perform a POST request
   */
  async post(endpoint: string, data?: Record<string, unknown>): Promise<APIResponse> {
    const ctx = await this.getContext();
    this.log.debug(`POST ${endpoint}`);
    
    return ctx.post(endpoint, { data });
  }

  /**
   * Perform a PUT request
   */
  async put(endpoint: string, data?: Record<string, unknown>): Promise<APIResponse> {
    const ctx = await this.getContext();
    this.log.debug(`PUT ${endpoint}`);
    
    return ctx.put(endpoint, { data });
  }

  /**
   * Perform a DELETE request
   */
  async delete(endpoint: string): Promise<APIResponse> {
    const ctx = await this.getContext();
    this.log.debug(`DELETE ${endpoint}`);
    
    return ctx.delete(endpoint);
  }

  /**
   * Create a user account via API (for test setup)
   */
  async createUserViaApi(userData: {
    name: string;
    email: string;
    password: string;
    title?: string;
    birth_date?: string;
    birth_month?: string;
    birth_year?: string;
    firstname?: string;
    lastname?: string;
    company?: string;
    address1?: string;
    address2?: string;
    country?: string;
    state?: string;
    city?: string;
    zipcode?: string;
    mobile_number?: string;
  }): Promise<{ success: boolean; message: string }> {
    try {
      const ctx = await this.getContext();
      const response = await ctx.post('/api/createAccount', {
        form: userData
      });
      
      const body = await response.json();
      this.log.info('User created via API', { email: userData.email, status: body.responseCode });
      
      return {
        success: body.responseCode === 201,
        message: body.message || ''
      };
    } catch (error) {
      this.log.error(`Failed to create user via API: ${(error as Error).message}`);
      return { success: false, message: (error as Error).message };
    }
  }

  /**
   * Delete a user account via API (for test cleanup)
   */
  async deleteUserViaApi(email: string, password: string): Promise<{ success: boolean; message: string }> {
    try {
      const ctx = await this.getContext();
      const response = await ctx.delete('/api/deleteAccount', {
        form: { email, password }
      });
      
      const body = await response.json();
      this.log.info('User deleted via API', { email, status: body.responseCode });
      
      return {
        success: body.responseCode === 200,
        message: body.message || ''
      };
    } catch (error) {
      this.log.error(`Failed to delete user via API: ${(error as Error).message}`);
      return { success: false, message: (error as Error).message };
    }
  }

  /**
   * Verify user login via API
   */
  async verifyLoginViaApi(email: string, password: string): Promise<boolean> {
    try {
      const ctx = await this.getContext();
      const response = await ctx.post('/api/verifyLogin', {
        form: { email, password }
      });
      
      const body = await response.json();
      return body.responseCode === 200;
    } catch (error) {
      this.log.error(`Failed to verify login via API: ${(error as Error).message}`);
      return false;
    }
  }

  /**
   * Get products list via API
   */
  async getProductsList(): Promise<unknown[]> {
    try {
      const ctx = await this.getContext();
      const response = await ctx.get('/api/productsList');
      const body = await response.json();
      return body.products || [];
    } catch (error) {
      this.log.error(`Failed to get products: ${(error as Error).message}`);
      return [];
    }
  }

  /**
   * Search products via API
   */
  async searchProducts(searchTerm: string): Promise<unknown[]> {
    try {
      const ctx = await this.getContext();
      const response = await ctx.post('/api/searchProduct', {
        form: { search_product: searchTerm }
      });
      const body = await response.json();
      return body.products || [];
    } catch (error) {
      this.log.error(`Failed to search products: ${(error as Error).message}`);
      return [];
    }
  }

  /**
   * Cleanup - dispose the API context
   */
  async dispose(): Promise<void> {
    if (this.context) {
      await this.context.dispose();
      this.context = null;
      this.log.debug('API context disposed');
    }
  }
}

// Factory function
export function createApiHelper(baseUrl?: string): ApiHelper {
  return new ApiHelper(baseUrl);
}

export default ApiHelper;
