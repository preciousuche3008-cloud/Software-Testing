# Conduit Playwright Tests

End-to-end test suite for the [RealWorld "Conduit"](https://github.com/gothinkster/realworld)
demo app, built with [Playwright](https://playwright.dev) and TypeScript.

## What this project covers
- UI tests for core user flows (register, login, articles)
- Locators based on roles, labels, and placeholders rather than brittle CSS selectors
- Unique test data per run so tests are repeatable

*Planned: Page Object Model, shared login state, API tests, network mocking,
visual and accessibility checks, and a GitHub Actions pipeline.*

## Getting started
```bash
git clone  https://github.com/preciousuche3008-cloud/Software-Testing.git
cd conduit-playwright-tests
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

## Project status
Work in progress. Currently at: authentication tests. i wanna check something real quick
