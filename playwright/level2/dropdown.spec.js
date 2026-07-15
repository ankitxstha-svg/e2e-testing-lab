const { test, expect } = require('@playwright/test')
const { DropdownPage } = require('../pages/DropdownPage')

test.describe('Level 2 - Dropdown (Playwright + POM)', () => {
  test('selects Option 1', async ({ page }) => {
    const dropdownPage = new DropdownPage(page)
    await dropdownPage.goto()
    await dropdownPage.selectByValue('1')
    await expect(dropdownPage.selectedOption()).toHaveText('Option 1')
  })

  test('selects Option 2', async ({ page }) => {
    const dropdownPage = new DropdownPage(page)
    await dropdownPage.goto()
    await dropdownPage.selectByValue('2')
    await expect(dropdownPage.selectedOption()).toHaveText('Option 2')
  })
})
