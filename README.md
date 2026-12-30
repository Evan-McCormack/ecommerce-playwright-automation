# E-commerce Playwright Automation Framework

## Project Overview

An end-to-end test automation framework built using Playwright and TypeScript to test e-commerce application functionality.

This project demonstrates practical automation engineering skills, including reusable test architecture, Page Object Model, custom fixtures, test data management and automated browser testing.

**Application under test:** [SauceDemo](https://www.saucedemo.com/)

## Technologies Used

- TypeScript
- Playwright
- Node.js
- Git and GitHub
- dotenv
- Visual Studio Code

## Framework Architecture

```text
ecommerce-automation/
├── fixture/
│   └── test.ts
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   └── CheckoutOverviewPage.ts
├── test-data/
│   └── users.ts
├── tests/
│   ├── login/
│   ├── products/
│   ├── cart/
│   └── checkout/
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Automated Test Coverage

- User authentication
- Invalid login scenarios
- Product catalogue validation
- Product sorting
- Adding and removing cart items
- Cart validation
- Checkout information validation
- End-to-end purchase flow
- Reusable custom fixtures

## Framework Features

- Page Object Model (POM)
- Reusable page classes
- Custom Playwright fixtures
- Centralised test data
- Environment variable configuration
- Chromium and Firefox browser projects
- Automated HTML test reporting

## Installation

Clone the repository:

```bash
git clone https://github.com/Evan-McCormack/ecommerce-playwright-automation.git
```

Navigate into the project:

```bash
cd ecommerce-playwright-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium firefox
```

Create a `.env` file in the project root:

```text
BASE_URL=https://www.saucedemo.com
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run Chromium tests:

```bash
npx playwright test --project=chromium
```

Run Firefox tests:

```bash
npx playwright test --project=firefox
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Test Reports

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Author

**Evan McCormack**

GitHub: [Evan-McCormack](https://github.com/Evan-McCormack)

---

This project is part of my continued development in software testing and test automation, with a focus on Playwright, TypeScript and modern QA engineering practices.