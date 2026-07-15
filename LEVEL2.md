# Level 2 — Next-level automation

You already know:

> Go → Find → Do → Check

Level 2 adds **cleaner structure** and **more real user journeys**.

## New skills (same in all 3 tools)

| Skill | Kid meaning | Why it matters |
|-------|-------------|----------------|
| **Page Object Model (POM)** | Put page buttons/boxes in one reuse box | Less copy-paste, easier fixes |
| **Fixtures / test data** | Keep usernames/passwords in a JSON file | Change data without rewriting every test |
| **Multi-step journey** | Login → Secure page → Logout | Tests real user stories, not one click |
| **Other UI controls** | Dropdown select | Not every page is only type+click |

## New files to read

### Cypress
- `cypress/support/pages/LoginPage.js`
- `cypress/e2e/level2/login-journey.cy.js`
- `cypress/e2e/level2/dropdown.cy.js`

### Playwright
- `playwright/pages/LoginPage.js`
- `playwright/level2/login-journey.spec.js`
- `playwright/level2/dropdown.spec.js`

### Selenium
- `selenium/pages/LoginPage.js`
- `selenium/level2/run.js`

### Shared data
- `test-data/users.json`
- `cypress/fixtures/users.json` (Cypress copy)

## How to run Level 2

```bash
cd ~/e2e-testing-lab

# Cypress Level 2 only
npm run cypress:run -- --spec "cypress/e2e/level2/**/*.cy.js"

# Playwright Level 2 only
npm run playwright:test -- playwright/level2

# Selenium Level 2
npm run selenium:level2

# All Level 2
npm run test:level2
```

## Before vs after (POM)

**Level 1 style (scattered locators):**
```js
cy.get('#username').type('tomsmith')
cy.get('#password').type('...')
cy.get('button[type="submit"]').click()
```

**Level 2 style (page object):**
```js
loginPage.login(users.validUser.username, users.validUser.password)
```

Same robot work. Cleaner story.

## Homework

1. Run `npm run test:level2`
2. Open one Page Object file and one Level 2 test file
3. Answer:
   - What problem does POM solve?
   - Why put users in JSON?
   - What is one multi-step journey you tested?
