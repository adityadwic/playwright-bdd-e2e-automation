/**
 * Environment Configuration
 * Multi-environment support for the test framework
 * 
 * Target: https://www.saucedemo.com (fast, reliable demo site)
 * Loads .env file and provides environment-specific configurations
 */

import * as dotenv from 'dotenv';
import { IEnvironmentConfig, IBrowserConfig } from './types';

// Load .env file - must be called before accessing process.env
dotenv.config();

export const environments: Record<string, IEnvironmentConfig> = {
  development: {
    name: 'development',
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    timeout: 30000,
    retries: 1,
    headless: false,
    slowMo: 50,
    viewport: { width: 1920, height: 1080 }
  },
  staging: {
    name: 'staging',
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    timeout: 30000,
    retries: 2,
    headless: true,
    slowMo: 0,
    viewport: { width: 1920, height: 1080 }
  },
  production: {
    name: 'production',
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    timeout: 60000,
    retries: 3,
    headless: true,
    slowMo: 0,
    viewport: { width: 1920, height: 1080 }
  },
  ci: {
    name: 'ci',
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    timeout: 60000,
    retries: 2,
    headless: true,
    slowMo: 0,
    viewport: { width: 1920, height: 1080 }
  }
};

/**
 * Get current environment configuration
 * Priority: ENV variable > default (development)
 */
export function getEnvironmentConfig(): IEnvironmentConfig {
  const envName = process.env.TEST_ENV || 'development';
  const config = environments[envName];
  
  if (!config) {
    console.warn(`Environment '${envName}' not found, using 'development'`);
    return environments.development;
  }
  
  return config;
}

/**
 * Browser configuration based on environment
 */
export function getBrowserConfig(): IBrowserConfig {
  const env = getEnvironmentConfig();
  return {
    headless: process.env.HEADLESS === 'true' || env.headless,
    slowMo: parseInt(process.env.SLOW_MO || '') || env.slowMo,
    viewport: env.viewport,
    timeout: env.timeout
  };
}

// Re-export types for convenience
export type { IEnvironmentConfig, IBrowserConfig };

export default getEnvironmentConfig;
