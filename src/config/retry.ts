/**
 * Retry Configuration
 * Configures automatic retry behavior for flaky tests
 * 
 * Uses consolidated IRetryConfig from types.ts
 */

import { IRetryConfig } from './types';

export const retryConfig: IRetryConfig = {
  // Number of retries for failed scenarios
  retries: process.env.CI ? 2 : 1,
  
  // Delay between retries in ms
  retryDelay: 1000,
  
  // Tags that should always retry
  retryTags: ['@flaky', '@retry'],
  
  // Tags that should never retry
  noRetryTags: ['@critical', '@no-retry'],
  
  // Maximum total retries per test run
  maxTotalRetries: 10
};

/**
 * Retry helper function
 * Retries an async function with exponential backoff
 */
export async function retryAsync<T>(
  fn: () => Promise<T>,
  options: {
    retries?: number;
    delay?: number;
    backoff?: number;
    onRetry?: (error: Error, attempt: number) => void;
  } = {}
): Promise<T> {
  const {
    retries = 3,
    delay = 1000,
    backoff = 2,
    onRetry = () => {}
  } = options;

  let lastError: Error;
  
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt <= retries) {
        const waitTime = delay * Math.pow(backoff, attempt - 1);
        onRetry(lastError, attempt);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }
  
  throw lastError!;
}

/**
 * Retry decorator for step definitions
 * Usage: await retryStep(() => myAction(), 3)
 */
export async function retryStep<T>(
  action: () => Promise<T>,
  maxRetries: number = 2,
  delayMs: number = 500
): Promise<T> {
  return retryAsync(action, {
    retries: maxRetries,
    delay: delayMs,
    backoff: 1.5,
    onRetry: (error, attempt) => {
      console.log(`   ⚠️ Step failed, retrying (${attempt}/${maxRetries}): ${error.message}`);
    }
  });
}

export default retryConfig;
