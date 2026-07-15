# Cypress vs Playwright vs Selenium

Personal notes from practicing the same login scenarios in all three tools.

| Topic | Cypress | Playwright | Selenium |
|-------|---------|------------|----------|
| Language I used | JavaScript | JavaScript | JavaScript |
| How I ran it | `npm run cypress:run` / `cypress:open` | `npm run playwright:test` / `playwright:ui` | `npm run selenium:test` |
| What I liked | Easiest to watch while learning | Fast, clean API, strong UI mode | Forces me to understand waits/setup |
| What felt hard | Naming/file setup at first | Getting used to `async` / `await` | Explicit waits and more boilerplate |
| Speed feeling | Medium / friendly | Fast | Feels slower / more manual |
| Best for beginners? | Yes — best start for me | Also beginner-friendly after basics | Harder first tool |

## Shared ideas I learned

- **Locator** = how you find a box/button on the page (like `#username`)
- **Action** = type, click, etc.
- **Assertion** = check something is true (message appears, URL changed)
- **E2E** = test the whole path like a real user
- **Page Object Model** = keep one page’s locators/actions in a reusable class
- **Fixture / test data** = keep usernames/passwords in JSON instead of repeating them everywhere

## Which would I pick at work, and why?

For learning, Cypress felt easiest because I could watch each step. For a brand-new web project, I would lean toward Playwright as a modern default (speed and multi-browser feel strong). I would still keep Selenium knowledge because many older teams and enterprises still use it. Practicing the same flow in all three helped me compare them fairly instead of only reading blogs.
