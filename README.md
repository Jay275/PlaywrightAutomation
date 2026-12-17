# Playwright Automation

Browser automation tests built with [Playwright Test](https://playwright.dev/docs/intro). The current Playwright configuration runs tests in Chromium from the `tests/` directory.

## Requirements

- Node.js (use an active LTS release)
- npm

## Setup

Install the project dependencies and Chromium browser:

```bash
npm ci
npx playwright install chromium
```

The `ClientApp.spec.js` test signs in to the demo client application. To run it, create a local `.env` file from the example and provide the credentials:

```bash
cp .env.example .env
```

Set `CLIENT_APP_EMAIL` and `CLIENT_APP_PASSWORD` in `.env`. Keep credentials private; `.env` is excluded from Git.

## Running tests

Run the configured tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.js
npx playwright test tests/ClientApp.spec.js
npx playwright test tests/ClientReebok.spec.js
```

`tests/example.spec.js` currently uses `test.only`, so Playwright runs only that focused test during a normal test run. Remove `.only` when you want the full suite to run.

`tests/ClientReebok.spec.js` navigates to a Reebok Fitness page and calls `page.pause()` for interactive inspection. Run it in headed mode to inspect the page, then resume execution in the Playwright Inspector:

```bash
npx playwright test tests/ClientReebok.spec.js --headed
```

Generate and open an HTML report with:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

## Tests

| File | What it covers |
| --- | --- |
| `tests/example.spec.js` | Playwright site title and getting-started checks; `test.only` currently selects only the getting-started test |
| `tests/ClientApp.spec.js` | Signs in to the demo client app and reads product titles; requires the `.env` credentials |
| `tests/ClientReebok.spec.js` | Opens a Reebok Fitness video page and pauses for interactive inspection |

## Continuous integration

GitHub Actions runs `npm ci`, installs Playwright browsers and system dependencies, and runs `npx playwright test` on pushes and pull requests targeting `main` or `master`. The workflow is also configured to upload `playwright-report/` as an artifact when that directory is generated.
