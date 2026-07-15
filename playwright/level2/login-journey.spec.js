const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')
const { SecurePage } = require('../pages/SecurePage')
const users = require('../../test-data/users.json')

/**
 * LEVEL 2 - Playwright
 * Skills: Page Objects + fixtures + login→logout journey
 */

test.describe('Level 2 - Login journey (Playwright + POM)', () => {
  test('logs in with test data and reaches Secure Area', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const securePage = new SecurePage(page)

    await loginPage.goto()
    await loginPage.login(users.validUser.username, users.validUser.password)

    await expect(securePage.flash).toContainText('You logged into a secure area!')
    await expect(page).toHaveURL(/\/secure/)
    await expect(securePage.heading).toContainText('Secure Area')
  })

  test('logs in then logs out back to login page', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const securePage = new SecurePage(page)

    await loginPage.goto()
    await loginPage.login(users.validUser.username, users.validUser.password)
    await securePage.logout()

    await expect(page).toHaveURL(/\/login/)
    await expect(loginPage.flash).toContainText('You logged out of the secure area!')
  })

  test('shows error for invalid password from test data', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.goto()
    await loginPage.login(
      users.invalidPasswordUser.username,
      users.invalidPasswordUser.password
    )

    await expect(loginPage.flash).toContainText('Your password is invalid!')
  })
})
