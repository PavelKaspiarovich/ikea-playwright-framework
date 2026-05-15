# IKEA Playwright Framework

Automated UI tests for IKEA Jobs website using Playwright and Page Object Model (POM).

---

# Installation

Clone the repository and install project dependencies:

```bash
npm install
```

---

# Running Tests

## Run all tests

```bash
npx playwright test
```

## Run Scenario 1 only

Job search and save job flow:

```bash
npx playwright test tests/scenario1.spec.js
```

## Run Scenario 2 only

Job subscription flow:

```bash
npx playwright test tests/scenario2.spec.js
```

---

# Useful Playwright Commands

## Run tests in headed mode

Opens a visible browser window during execution:

```bash
npx playwright test --headed
```

## Run tests in debug mode

Useful for step-by-step debugging:

```bash
npx playwright test --debug
```

## Open Playwright HTML report

```bash
npx playwright show-report
```

---

# Tech Stack

- Playwright
- JavaScript
- Page Object Model (POM)

---

# Project Structure

```text
pages/                  Page Objects
pages/components/       Reusable UI components
tests/                  Test scenarios
utils/                  Helper functions
playwright.config.js    Playwright configuration
```

---

# Test Scenarios

## Scenario 1

- Search jobs by keyword
- Fallback search logic:
  - Manager
  - Designer
- Open job details
- Save selected job
- Validate saved jobs section

## Scenario 2

- Subscribe for job alerts
- Random email generation
- Validate successful subscription message

---

# Notes

- Cookies must be accepted before interacting with the "Save Job" functionality.
- Random email generation is used to avoid duplicate subscriptions during test execution.
- Console logging was added for better test execution visibility.

---

# Environment Variables

No environment variables are required for this project.