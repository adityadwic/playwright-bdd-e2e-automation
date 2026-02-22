/**
 * Type definitions for configuration
 * Single source of truth for all config interfaces
 */

export interface IRetryConfig {
  retries: number;
  retryDelay: number;
  retryTags: string[];
  noRetryTags: string[];
  maxTotalRetries: number;
}

export interface IEnvironmentConfig {
  name: string;
  baseUrl: string;
  timeout: number;
  retries: number;
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
}

export interface IBrowserConfig {
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
  timeout: number;
}
