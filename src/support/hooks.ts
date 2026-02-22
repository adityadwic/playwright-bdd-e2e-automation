import { Before, After, BeforeAll, AfterAll, Status, AfterStep, setDefaultTimeout } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import { logger } from '../utils/logger';
import * as fs from 'fs';

// Set default step timeout to 30 seconds
setDefaultTimeout(30000);

const log = logger.child('Hooks');

/**
 * Ensure directories exist
 */
function ensureDirectoryExists(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Before All Hook - Setup before all scenarios
 */
BeforeAll(async function () {
  log.suite('Starting BDD Test Suite', {
    date: new Date().toISOString(),
    environment: process.env.TEST_ENV || 'development',
    browser: process.env.BROWSER || 'chromium',
    nodeVersion: process.version
  });
  
  // Create required directories
  ensureDirectoryExists('screenshots');
  ensureDirectoryExists('videos');
  ensureDirectoryExists('reports');
  ensureDirectoryExists('allure-results');
});

/**
 * Before Hook - Setup before each scenario
 */
Before(async function (this: CustomWorld, scenario) {
  const scenarioName = scenario.pickle.name;
  const tags = scenario.pickle.tags.map(t => t.name);
  
  log.scenario(scenarioName, tags);
  
  // Initialize browser and page objects
  await this.init();
});

/**
 * After Step Hook - Capture screenshot on failure
 */
AfterStep(async function (this: CustomWorld, { result, pickleStep }) {
  if (result?.status === Status.FAILED) {
    const stepName = pickleStep?.text?.replace(/[^a-zA-Z0-9]/g, '_') || 'unknown_step';
    
    try {
      const screenshot = await this.takeScreenshot(`failure_${stepName}`);
      this.attach(screenshot, 'image/png');
      log.step(`Screenshot captured for failed step: ${pickleStep?.text}`);
    } catch (error) {
      log.error(`Failed to capture screenshot: ${error}`);
    }
  }
});

/**
 * After Hook - Cleanup after each scenario
 */
After(async function (this: CustomWorld, scenario) {
  const status = scenario.result?.status;
  const scenarioName = scenario.pickle.name;
  
  // Log scenario result
  if (status === Status.PASSED) {
    log.pass(`Scenario PASSED: ${scenarioName}`);
  } else if (status === Status.FAILED) {
    log.fail(`Scenario FAILED: ${scenarioName}`);
    
    // Take final screenshot on failure
    try {
      const screenshot = await this.takeScreenshot(`scenario_failure_${scenarioName.replace(/[^a-zA-Z0-9]/g, '_')}`);
      this.attach(screenshot, 'image/png');
    } catch (error) {
      log.error(`Failed to capture final screenshot: ${error}`);
    }

    // Capture page state for debugging
    try {
      const url = this.page.url();
      const title = await this.page.title();
      this.attach(`URL: ${url}\nTitle: ${title}`, 'text/plain');
      log.debug('Page state captured', { url, title });
    } catch {
      // Page might already be closed
    }
  } else if (status === Status.SKIPPED) {
    log.step(`Scenario SKIPPED: ${scenarioName}`);
  }

  // Cleanup browser resources
  await this.cleanup();
});

/**
 * After All Hook - Teardown after all scenarios
 */
AfterAll(async function () {
  log.suite('BDD Test Suite Completed', {
    finishedAt: new Date().toISOString()
  });
});
