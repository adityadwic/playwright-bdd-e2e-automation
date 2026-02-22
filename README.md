<div align="center">

# 🧪 Enterprise BDD Test Automation Framework
**Playwright + Cucumber.js + TypeScript**

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Cucumber](https://img.shields.io/badge/Cucumber-23D96C?style=for-the-badge&logo=cucumber&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

An enterprise-grade End-to-End (E2E) testing framework designed to demonstrate senior-level test architecture, clean coding practices, and modern reporting. Target application: **[SauceDemo (Swag Labs)](https://www.saucedemo.com/)**.

[Features](#-key-features) • [Architecture](#-architecture-and-design-patterns) • [Getting Started](#-getting-started) • [Reporting](#-custom-reporting-dashboard) • [CI/CD](#-cicd-integration)

</div>

---

## � Repository Name Ideas

If you are uploading this to your GitHub portfolio, here are some professional repository name ideas:
- `playwright-cucumber-enterprise-framework`
- `saucedemo-e2e-bdd-automation`
- `playwright-bdd-test-architecture`
- `advanced-playwright-cucumber-suite`
- `swaglabs-automation-framework`

---

## ✨ Key Features

This framework is built to scale and handle complex enterprise testing scenarios. It includes:

| Feature | Description |
|---------|-------------|
| 🥒 **BDD with Cucumber** | Highly readable Gherkin feature files (`Given`, `When`, `Then`) that bridge the gap between business and technical teams. |
| 🎭 **Playwright Integration** | Fast, reliable execution with auto-waiting, parallelization, and modern browser support. |
| 🏗️ **Page Object Model (POM)** | Strict separation of DOM locators, interactions, and test logic for high maintainability. |
| � **Data-Driven Testing** | Uses `Scenario Outlines` and external JSON test data payloads (`users.json`) to validate multiple scenarios efficiently. |
| � **Environment Management** | Secure management of base URLs, environments (`dev`, `staging`), and credentials using `.env` files. |
| � **Modern Glassmorphism Reports** | Automated, deeply customized, and beautifully animated HTML execution dashboards generated at the end of each run. |
| ✨ **Strict Type Safety** | Fully written in TypeScript with ESLint and Prettier for robust code quality. |

## 🏗️ Architecture and Design Patterns

The codebase strictly adheres to the **Page Object Model (POM)** and **Dependency Injection** via Cucumber's Custom World.

```text
bdd-enterprise-test-framework/
├── 📁 features/               # Gherkin .feature files (Business Layer)
│   ├── login.feature
│   ├── cart.feature
│   ├── checkout.feature
│   └── 📁 step-definitions/   # Step mapping to Page Objects (Glue Code)
├── 📁 src/
│   ├── 📁 pages/              # Page Object Model (POM)
│   │   ├── BasePage.ts        # Abstract common interactions
│   │   └── LoginPage.ts       # Specific page components
│   ├── 📁 support/            # Cucumber configuration
│   │   ├── hooks.ts           # Setup and Teardown logic
│   │   └── world.ts           # Custom World state management
│   └── 📁 utils/              # General utilities (Logger, etc.)
├── 📁 test-data/              # External JSON datasets
├── 📁 scripts/                # Custom HTML Report generator
└── cucumber.js                # Cucumber runtime configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/repo-name.git
   cd repo-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   *(Ensure valid SauceDemo credentials and configurations are correctly set in the `.env` file)*

---

## 🏃‍♂️ Test Execution

The framework comes with a highly flexible set of execution scripts. Custom test tags are used to organize suites.

```bash
# Run the complete test suite
npm test

# Run specific functional suites via Tags
npm run test:smoke        # Fast sanity checks
npm run test:regression   # Full regression suite
npm run test:login        # Specific login module

# Run in parallel across multiple workers
npm run test:parallel

# Cross Browser Testing
npm run test:chrome
npm run test:firefox
```

---

## 📊 Custom Reporting Dashboard

This framework features a custom-built, premium HTML report generator. Instead of basic generic output, it compiles the `cucumber-report.json` into a modern **Glassmorphism-styled Dashboard**.

**Features:**
- Animated SVG pass rate ring charts.
- Feature and Scenario-level granular execution breakdowns.
- Step-by-step logs with duration timestamps.
- Metadata tracking (Browser, Node version, Execution duration).

**It is automatically generated after every `npm test` run via NPM hooks.** 
To manually generate and view the report:
```bash
npm run report:html
open reports/cucumber-report.html
```

---

## � CI/CD Integration

The repository is structured to seamlessly integrate with **GitHub Actions** or **GitLab CI**. The use of headless execution flags (`HEADLESS=true`) and exit codes ensures that failures properly fail the pipeline build, while test artifacts (reports and screenshots) can be uploaded as workflow artifacts.

---

## 👨‍💻 Author

**Aditya Dwi Cahyono**  
*Senior QA Engineer / SDET*  
[LinkedIn Profile] | [GitHub Profile](https://github.com/yourusername)

> Built to demonstrate advanced capabilities in modern end-to-end testing, framework architecture, and UX-focused automated reporting.
