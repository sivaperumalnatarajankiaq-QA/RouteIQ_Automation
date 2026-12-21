# RouteIQ Driver Management Automation   

Hybrid UI automation starter using **JavaScript + Playwright + Cucumber** with Page Object Model and data-driven test data.

## Scope
- Driver list and navigation
- Add and edit driver
- Aadhaar: exactly 12 numeric digits
- Driving licence: `SS-RR-YYYY-NNNNNNN` (15 alphanumeric characters excluding 3 hyphens; 18 displayed characters)
- Search and filters
- CSV import
- Positive and negative validations
- Screenshots on failure and Cucumber JSON/HTML reports

> The source workbook contains 82 manual test cases. This repository starts with reusable automation foundations and representative executable scenarios. Complete the remaining cases after confirming the live application's URL, selectors, roles, permissions and test data. Do not mark a case automated or passed until it has run against the application.

## Requirements
- Node.js 20+
- VS Code
- Git
- Access to a RouteIQ QA/test environment and dedicated test credentials

## Setup
```bash
npm install
npx playwright install
copy .env.example .env
```
Edit `.env` with the QA URL and test credentials. Never commit real credentials.

## Run
```bash
npm test
npm run test:driver
npm run test:headed
npm run report
```

## Project structure
```text
features/                 Gherkin feature files
step-definitions/         Cucumber step implementations
pages/                    Page Object Model classes
hooks/                    Browser lifecycle and failure screenshots
support/                  World, config and shared utilities
test-data/                Synthetic test data
reports/                  Generated reports (ignored by Git)
screenshots/              Failure screenshots (ignored by Git)
.github/workflows/        CI workflow
```

## Framework design
This is a hybrid framework: BDD (Cucumber) + POM + reusable utilities + data-driven examples. Playwright is the browser automation engine. Selenium is intentionally not mixed into the same browser session; add a separate Selenium suite only if the project specifically requires WebDriver coverage.

## Important validation clarification
The agreed licence pattern is `SS-RR-YYYY-NNNNNNN`. It has 15 alphanumeric characters excluding hyphens and 18 characters including hyphens. Confirm this with the product owner before sign-off if a separate 17-digit rule is still expected.

## Configuration / selectors
The live application's exact selectors are not present in the workbook. The page objects use accessible labels, roles and placeholder selector examples. Update them using the actual RouteIQ DOM or approved test IDs before running against the live environment.
