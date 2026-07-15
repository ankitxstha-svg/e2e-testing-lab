# Learnings — E2E Automation Lab

Name: Ankit Shrestha  
Date: 15 July 2026  
Focus: Cypress, Playwright, Selenium (hands-on practice)

## 1) What is E2E testing? (my words)

End-to-end (E2E) testing checks whether an application works from a real user's point of view in a real browser. The automation opens the app, types/clicks like a person, and asserts that the expected result appears. These tests are great for critical journeys like login, but they are slower than unit tests, so teams usually focus them on the most important flows.

## 2) Tools I practiced

- [x] Cypress
- [x] Playwright
- [x] Selenium

## 3) Scenarios I automated

Website: https://the-internet.herokuapp.com/login

Level 1:
- Valid login
- Invalid password error

Level 2:
- Page Object Model for login / secure / dropdown pages
- Test data from JSON fixtures
- Login → secure area → logout journey
- Dropdown selection

## 4) Commands I can run

```bash
npm run cypress:run
npm run playwright:test
npm run selenium:test
npm run test:level2
```

## 5) What surprised me most

The same core pattern appears in all three tools: **Go → Find → Do → Check**. Once I understood that, switching tools felt much easier. Also, watching Cypress and Playwright UI modes made automation less abstract and more fun.

## 6) Biggest difference I noticed

Cypress and Playwright handle a lot of waiting for you. Selenium often needs more manual control (for example explicit waits and browser setup). That made Selenium feel harder at first, but useful for understanding how browser automation works underneath.

## 7) If I continue learning next

- More Page Object coverage
- CI (for example GitHub Actions)
- Stronger assertions and failure screenshots
- Testing against a real product flow (with permission)

## 8) Confidence (1–5)

| Skill | Score |
|-------|-------|
| Explain E2E testing | 4/5 |
| Cypress basics | 4/5 |
| Playwright basics | 3/5 |
| Selenium basics | 3/5 |
| Compare the 3 tools | 4/5 |
| Page Objects / fixtures | 3/5 |
