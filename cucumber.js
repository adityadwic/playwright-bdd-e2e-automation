/**
 * Cucumber.js Configuration
 * Enterprise BDD Test Framework
 */

const common = {
    require: [
        'src/support/**/*.ts',
        'features/step-definitions/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
        'progress-bar',
        'html:reports/cucumber-basic-report.html',
        'json:reports/cucumber-report.json'
    ],
    formatOptions: {
        snippetInterface: 'async-await'
    },
    // Built-in retry for flaky tests (replaces custom retry logic)
    retry: process.env.CI ? 2 : 1,
    retryTagFilter: '@flaky or @retry'
};

module.exports = {
    default: {
        ...common,
        paths: ['features/**/*.feature']
    },
    smoke: {
        ...common,
        paths: ['features/**/*.feature'],
        tags: '@smoke'
    },
    regression: {
        ...common,
        paths: ['features/**/*.feature'],
        tags: '@regression'
    },
    critical: {
        ...common,
        paths: ['features/**/*.feature'],
        tags: '@critical'
    },
    parallel: {
        ...common,
        paths: ['features/**/*.feature'],
        parallel: 4
    }
};
