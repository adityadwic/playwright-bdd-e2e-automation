<div align="center">

# 🧪 Enterprise BDD Test Automation Framework

### Playwright · Cucumber.js · TypeScript

<br/>

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Cucumber](https://img.shields.io/badge/Cucumber-23D96C?style=for-the-badge&logo=cucumber&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)

<br/>

A production-ready, enterprise-grade E2E test automation framework showcasing **senior-level test architecture**, clean design patterns, containerized execution, and modern glassmorphism reporting.

<br/>

[Features](#-key-features) · [Architecture](#-architecture--design-patterns) · [Quick Start](#-quick-start) · [Test Execution](#-test-execution) · [Reporting](#-custom-reporting-dashboard) · [Docker](#-docker-support) · [CI/CD](#-cicd--github-actions)

</div>

<br/>

---

## ✨ Key Features

| Category | Feature | Details |
|:--------:|---------|---------|
| 🥒 | **BDD with Cucumber** | Human-readable Gherkin feature files (`Given / When / Then`) bridging business requirements and test automation |
| 🎭 | **Playwright Engine** | Lightning-fast execution with auto-waiting, built-in assertions, trace viewer, and multi-browser support |
| 🏗️ | **Page Object Model** | Strict POM architecture with an abstract `BasePage` providing 15+ reusable interaction methods |
| 📊 | **Glassmorphism Reports** | Custom-built premium HTML dashboard with animated SVG charts, step-level logs, and metadata tracking |
| 🔀 | **Cross-Browser Testing** | Matrix strategy across **Chromium**, **Firefox**, and **WebKit** — locally and in CI |
| 🐳 | **Docker Support** | Full containerization with `Dockerfile` + `docker-compose.yml` for isolated, reproducible test runs |
| ⚙️ | **Multi-Environment** | Seamless switching between `development`, `staging`, `production`, and `ci` environments via `.env` |
| 🔁 | **Smart Retry Logic** | Built-in Cucumber retry mechanism with configurable retry counts and `@flaky` / `@retry` tag filters |
| 📸 | **Auto Screenshots** | Automatic failure screenshots captured at both step-level and scenario-level for debugging |
| 🎥 | **Video Recording** | Optional Playwright video capture per test for visual debugging (`RECORD_VIDEO=true`) |
| 📦 | **Data-Driven Tests** | External JSON test data (`users.json`) + Scenario Outlines for parameterized testing |
| ✅ | **Strict Type Safety** | Full TypeScript coverage with ESLint + Prettier enforcing consistent code quality |
| 🏷️ | **Tag-Based Suites** | Organized test suites via Cucumber tags: `@smoke`, `@regression`, `@critical`, `@login`, etc. |
| 🚀 | **GitHub Actions CI** | Cross-browser test matrix, Docker validation, artifact uploads, and summary reporting out of the box |

---

## 🏗️ Architecture & Design Patterns

The framework strictly follows **Page Object Model (POM)** and **Dependency Injection** via Cucumber's Custom World pattern.

```
playwright-bdd-e2e-automation/
│
├── 📁 features/                    # Gherkin feature files (Business Layer)
│   ├── login.feature               #   → Authentication scenarios (7 scenarios)
│   ├── cart.feature                 #   → Shopping cart management (5 scenarios)
│   ├── products.feature            #   → Product browsing & search (6 scenarios)
│   ├── register.feature            #   → Checkout process flow (4 scenarios)
│   └── 📁 step-definitions/        #   → Step implementations (Glue Code)
│       ├── common.steps.ts         #       Shared steps (navigation, login)
│       ├── login.steps.ts          #       Login-specific steps
│       ├── cart.steps.ts           #       Cart operation steps
│       ├── products.steps.ts       #       Product interaction steps
│       └── register.steps.ts       #       Checkout flow steps
│
├── 📁 src/
│   ├── 📁 pages/                   # Page Object Model (POM)
│   │   ├── BasePage.ts             #   → Abstract base with 15+ common methods
│   │   ├── HomePage.ts             #   → Home page interactions
│   │   ├── LoginPage.ts            #   → Login form & validation
│   │   ├── SignupPage.ts           #   → User registration
│   │   ├── AccountPage.ts          #   → Account management
│   │   ├── ProductsPage.ts         #   → Product listing & filtering
│   │   ├── ProductDetailPage.ts    #   → Product detail view
│   │   ├── CartPage.ts             #   → Cart operations
│   │   └── index.ts                #   → Barrel export
│   │
│   ├── 📁 support/                 # Cucumber Infrastructure
│   │   ├── world.ts                #   → Custom World with DI & page objects
│   │   └── hooks.ts                #   → Before/After lifecycle hooks
│   │
│   ├── 📁 config/                  # Environment Configuration
│   │   ├── environments.ts         #   → Multi-env configs (dev/staging/prod/ci)
│   │   ├── types.ts                #   → TypeScript interfaces
│   │   └── retry.ts                #   → Retry configuration
│   │
│   └── 📁 utils/                   # Utilities
│       ├── logger.ts               #   → Structured logger with colored output
│       ├── api-helper.ts           #   → REST API helper for hybrid testing
│       ├── test-data-loader.ts     #   → JSON test data loader
│       └── index.ts                #   → Barrel export
│
├── 📁 test-data/                   # External Test Data
│   └── users.json                  #   → Test user profiles & credentials
│
├── 📁 scripts/                     # Automation Scripts
│   ├── generate-cucumber-report.ts #   → Custom HTML report generator
│   └── clean-reports.sh            #   → Report cleanup utility
│
├── 📁 .github/workflows/          # CI/CD Pipeline
│   └── e2e-tests.yml              #   → Cross-browser GitHub Actions workflow
│
├── Dockerfile                      # Container image definition
├── docker-compose.yml              # Multi-service container orchestration
├── cucumber.js                     # Cucumber runtime profiles
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript compiler options
├── .eslintrc.json                  # ESLint rules
├── .prettierrc                     # Prettier formatting
└── .env.example                    # Environment variable template
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | `>= 18.0.0` |
| npm | `>= 9.0.0` |
| Docker *(optional)* | `>= 20.0` |

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/adityadwic/playwright-bdd-e2e-automation.git
cd playwright-bdd-e2e-automation

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Setup environment variables
cp .env.example .env
```

### Environment Configuration

The `.env` file supports the following variables:

| Variable | Default | Options |
|----------|---------|---------|
| `TEST_ENV` | `development` | `development`, `staging`, `production`, `ci` |
| `BASE_URL` | `https://www.saucedemo.com` | Any valid URL |
| `BROWSER` | `chromium` | `chromium`, `firefox`, `webkit` |
| `HEADLESS` | `true` | `true`, `false` |
| `SLOW_MO` | `0` | Milliseconds (for debugging) |
| `RECORD_VIDEO` | `false` | `true`, `false` |
| `PARALLEL_WORKERS` | `4` | Any positive integer |
| `LOG_LEVEL` | `INFO` | `DEBUG`, `INFO`, `WARN`, `ERROR`, `SILENT` |

---

## 🏃‍♂️ Test Execution

### Core Commands

```bash
# Run the full test suite (auto-generates HTML report)
npm test

# Run by test suite tags
npm run test:smoke           # @smoke — fast sanity checks
npm run test:regression      # @regression — full regression
npm run test:critical        # @critical — high-priority flows
npm run test:login           # @login — authentication module

# Parallel execution (4 workers)
npm run test:parallel

# Dry run (validate step definitions without execution)
npm run test:dry-run
```

### Cross-Browser Testing

```bash
npm run test:chrome          # Chromium
npm run test:firefox         # Firefox
npm run test:safari          # WebKit (Safari)
npm run test:all-browsers    # Sequential run across all 3 browsers
```

### Code Quality

```bash
npm run lint                 # Run ESLint checks
npm run lint:fix             # Auto-fix ESLint issues
npm run format               # Format code with Prettier
```

### Cleanup

```bash
npm run clean                # Remove all generated artifacts
npm run clean:reports        # Remove report files only
```

---

## 📊 Custom Reporting Dashboard

The framework features a **custom-built premium HTML report generator** that compiles `cucumber-report.json` into a modern **glassmorphism-styled dashboard**.
<img width="1439" height="776" alt="image" src="https://github.com/user-attachments/assets/0bfafe6f-b4d8-40f0-969d-a1f586e62894" />


### Report Highlights

- 🎯 **Animated SVG ring charts** for pass/fail rate visualization
- 📋 **Feature & scenario-level** granular execution breakdown
- 🕐 **Step-by-step logs** with precise duration timestamps
- 🖥️ **Metadata tracking** — Browser, Node.js version, execution time
- 📸 **Embedded failure screenshots** directly in the report
<img width="1439" height="775" alt="image" src="https://github.com/user-attachments/assets/1f7a1838-686f-4a4a-ba81-e43397d3bb10" />

### Generate Reports

```bash
# Auto-generated after every `npm test` run via posttest hook

# Manual generation
npm run report:html

# Open the report
open reports/cucumber-report.html

# Allure report (alternative)
npm run report:allure
```

---

## 🐳 Docker Support

Run tests in isolated, reproducible containers — no local browser installation needed.

### Quick Docker Commands

```bash
# Build the image
npm run docker:build

# Run smoke tests in container
npm run docker:test

# Run specific suite
npm run docker:smoke

# Interactive shell for debugging
npm run docker:shell
```

### Docker Compose Services

The `docker-compose.yml` provides pre-configured services:

| Service | Description | Browser |
|---------|-------------|---------|
| `e2e-tests` | Main test runner | Chromium |
| `smoke-tests` | Smoke test suite | Chromium |
| `regression-tests` | Full regression suite | Chromium |
| `firefox-tests` | Cross-browser testing | Firefox |
| `webkit-tests` | Cross-browser testing | WebKit |

```bash
# Run a specific service
docker compose up smoke-tests

# Run cross-browser suite
docker compose up firefox-tests webkit-tests

# Run all services
docker compose up
```

---

## ⚙️ CI/CD — GitHub Actions

The repository includes a fully configured **GitHub Actions** workflow (`.github/workflows/e2e-tests.yml`) that runs automatically on:

- ✅ Push to `main` or `develop`
- ✅ Pull requests targeting `main`
- ✅ Manual dispatch with environment selection

### Pipeline Jobs

```
┌─────────┐     ┌──────────────────────────────┐     ┌─────────┐
│  Lint   │────▶│  Cross-Browser Test Matrix   │────▶│ Summary │
│ Check   │     │  ├── Chromium                │     │ Report  │
└─────────┘     │  ├── Firefox                 │     └─────────┘
      │         │  └── WebKit                  │
      │         └──────────────────────────────┘
      │
      └────────▶┌──────────────────────────────┐
                │  Docker Build & Dry-Run      │────▶ (merged)
                └──────────────────────────────┘
```

### Uploaded Artifacts
- 📸 `screenshots-{browser}` — failure screenshots per browser
- 📄 `reports-{browser}` — HTML + JSON reports per browser

---

## 🧪 Test Coverage

| Feature File | Module | Scenarios | Tags |
|:-------------|:-------|:---------:|:-----|
| `login.feature` | Authentication | 7 | `@login` `@smoke` `@regression` |
| `cart.feature` | Shopping Cart | 5 | `@cart` `@regression` |
| `products.feature` | Product Catalog | 6 | `@products` `@smoke` `@regression` |
| `register.feature` | Checkout Flow | 4 | `@checkout` `@critical` `@smoke` |
| | **Total** | **22** | |

### Scenario Types

- ✅ **Positive flows** — Happy path validations
- ❌ **Negative flows** — Invalid input & error handling
- 🔄 **Data-driven** — Scenario Outlines with parameterized Examples
- 🔍 **Edge cases** — Empty fields, empty cart, cancel actions

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|:-----:|:-----------|:--------|
| 🌐 | **Playwright** | Browser automation engine with auto-wait & assertions |
| 🥒 | **Cucumber.js** | BDD framework with Gherkin syntax |
| 📘 | **TypeScript** | Type-safe test code with strict mode |
| 📦 | **Node.js** | Runtime environment (v18+) |
| 🐳 | **Docker** | Containerized test execution |
| 🔄 | **GitHub Actions** | CI/CD pipeline with matrix strategy |
| 📊 | **Custom Reporter** | Glassmorphism HTML dashboard generator |
| 📊 | **Allure** | Alternative rich reporting |
| 🔍 | **ESLint + Prettier** | Code quality & formatting |

---

## 👨‍💻 Author

<div align="center">

**Aditya Dwi Cahyono**
*Senior QA Engineer / SDET*

[![GitHub](https://img.shields.io/badge/GitHub-adityadwic-181717?style=for-the-badge&logo=github)](https://github.com/adityadwic)

> *Built to demonstrate advanced capabilities in modern end-to-end testing, framework architecture, containerized execution, and UX-focused automated reporting.*

</div>
