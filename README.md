# PlaywrightNew

A collection of beginner-friendly examples and exercises for JavaScript, TypeScript, Java, and Playwright. The chapter folders contain standalone learning snippets, while `tests/` contains Playwright end-to-end tests.

## Getting started

Install the Node.js dependencies and Playwright browsers:

```bash
npm install
npx playwright install
```

Run the Playwright tests:

```bash
npm test
```

The `Playwrightbasics/` folder contains its own Playwright installation and tests. The root test runner currently reports a duplicate-runner conflict while collecting those tests.

Additional npm scripts:

```bash
npm run test:headed
npm run show-report
```

## Repository contents

- `Chapter_01_Basics/` through `chapter_15_2D_Array/` - JavaScript, Java, and programming fundamentals.
- `Chapter_17_Promises/` and `Chapter_18_Async_Await/` - asynchronous JavaScript examples.
- `Chapter_20_Typescript_basics/`, `Chapter_26_Typescript/`, and `Chapter_27_Typescript_Interface/` - TypeScript fundamentals and interfaces.
- `Chapter_26_Typescript/198_TS_Part3.ts` - function annotations, including `void`, return values, `never`, and an infinite loop example.
- `Playwrightbasics/` - Playwright practice examples.
- `tests/` - top-level Playwright test specifications.
- `.github/workflows/playwright.yml` - runs Playwright tests on pushes and pull requests to `main`.
