# E2E Testing Lab

Hands-on practice project comparing **Cypress**, **Playwright**, and **Selenium** on the same login flow.

Built as a learning lab after exploring these tools — not a claim of years of production experience, but real runnable automation.

**Practice site:** https://the-internet.herokuapp.com/login  
(Public demo site for learning. No real credentials.)

## What this demonstrates

1. End-to-end (E2E) testing basics: Go → Find → Do → Check
2. Same scenarios automated in three popular tools
3. Level 2 patterns: Page Object Model (POM), fixtures/test data, multi-step journeys
4. A clear personal comparison of when each tool feels useful

## Levels

| Level | Skills | Location |
|-------|--------|----------|
| 1 | Login happy path + invalid password | `*/login*` files |
| 2 | Page Objects, fixtures, login→logout journey, dropdown | `*/level2*` + `LEVEL2.md` |

## Quick start

```bash
git clone <your-repo-url>
cd e2e-testing-lab
npm install
npx playwright install chromium
```

### Run Level 1

```bash
npm run cypress:run
npm run playwright:test
npm run selenium:test
```

### Run Level 2

```bash
npm run test:level2
```

### Optional GUI modes

```bash
npm run cypress:open
npm run playwright:ui
```

## Project structure

```text
e2e-testing-lab/
├── cypress/                 # Cypress Level 1 + Level 2 + page objects
├── playwright/              # Playwright Level 1 + Level 2 + page objects
├── selenium/                # Selenium Level 1 + Level 2 + page objects
├── test-data/users.json     # Shared test credentials (demo site only)
├── LEARNINGS.md             # What I learned
├── COMPARISON.md            # Tool comparison notes
├── LEVEL2.md                # Level 2 guide
└── README.md
```

## Scenarios covered

| Scenario | Expected result |
|----------|-----------------|
| Valid login (`tomsmith` / `SuperSecretPassword!`) | Success flash + `/secure` |
| Invalid password | Error flash |
| Login → Logout journey (Level 2) | Return to `/login` with logout message |
| Dropdown select (Level 2) | Selected option asserted |

## Comparison snapshot

| | Cypress | Playwright | Selenium |
|---|---|---|---|
| Best for | Friendly UI testing / learning | Modern apps, speed, multi-browser | Older/enterprise stacks, many languages |
| Waiting | Mostly automatic | Mostly automatic | More explicit waits |
| Feel | Easiest to watch | Fast and clean | More manual control |

**Takeaway:** Cypress felt easiest while learning. Playwright is a strong modern default. Selenium is valuable because many older codebases still use it. All three share the same core pattern: locate → act → assert.

## Notes for reviewers

- This is a **learning lab**, intentionally small and clear.
- Credentials belong to the public Heroku practice app, not a private product.
- See `LEARNINGS.md` and `COMPARISON.md` for written reflection.
- If `the-internet.herokuapp.com` returns **503**, the practice site is temporarily down — retry later. The suites passed earlier against that site when it was healthy.
