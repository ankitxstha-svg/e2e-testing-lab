const { test, expect } = require('@playwright/test')

/**
 * PLAYWRIGHT - beginner demo
 * Same mission as Cypress: login, check success, check bad password
 *
 * Playwright uses "page" = one browser tab you control with code
 */

test.describe('Login page (Playwright)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('logs in with a valid username and password', async ({ page }) => {
    await page.locator('#username').fill('tomsmith')
    await page.locator('#password').fill('SuperSecretPassword!')
    await page.locator('button[type="submit"]').click()

    await expect(page.locator('#flash')).toContainText(
      'You logged into a secure area!'
    )
    await expect(page).toHaveURL(/\/secure/)
    await expect(page.locator('h2')).toContainText('Secure Area')
  })

  test('shows an error with a wrong password', async ({ page }) => {
    await page.locator('#username').fill('tomsmith')
    await page.locator('#password').fill('wrong-password')
    await page.locator('button[type="submit"]').click()

    await expect(page.locator('#flash')).toContainText(
      'Your password is invalid!'
    )
  })
})
