/**
 * LEVEL 2 - Selenium
 * Skills: Page Objects + fixtures + login→logout + dropdown
 */

const { Builder } = require('selenium-webdriver')
const chrome = require('selenium-webdriver/chrome')
const assert = require('assert')
const users = require('../../test-data/users.json')
const { LoginPage } = require('../pages/LoginPage')
const { SecurePage } = require('../pages/SecurePage')
const { DropdownPage } = require('../pages/DropdownPage')

async function createDriver() {
  const options = new chrome.Options()
  options.addArguments('--headless=new', '--window-size=1280,800')
  return new Builder().forBrowser('chrome').setChromeOptions(options).build()
}

async function runCase(name, fn) {
  const driver = await createDriver()
  try {
    await fn(driver)
    console.log(`✅ PASS: ${name}`)
    return true
  } catch (err) {
    console.error(`❌ FAIL: ${name}`)
    console.error(err.message)
    return false
  } finally {
    await driver.quit()
  }
}

async function run() {
  let passed = 0
  let failed = 0

  const cases = [
    [
      'login with fixture reaches Secure Area',
      async (driver) => {
        const loginPage = new LoginPage(driver)
        const securePage = new SecurePage(driver)

        await loginPage.open()
        await loginPage.login(users.validUser.username, users.validUser.password)

        const flash = await securePage.flashText()
        assert.ok(flash.includes('You logged into a secure area!'))

        const url = await driver.getCurrentUrl()
        assert.ok(url.includes('/secure'))

        const heading = await securePage.headingText()
        assert.ok(heading.includes('Secure Area'))
      },
    ],
    [
      'login then logout back to login page',
      async (driver) => {
        const loginPage = new LoginPage(driver)
        const securePage = new SecurePage(driver)

        await loginPage.open()
        await loginPage.login(users.validUser.username, users.validUser.password)
        await securePage.logout()

        const url = await driver.getCurrentUrl()
        assert.ok(url.includes('/login'))

        const flash = await loginPage.flashText()
        assert.ok(flash.includes('You logged out of the secure area!'))
      },
    ],
    [
      'invalid password from fixture shows error',
      async (driver) => {
        const loginPage = new LoginPage(driver)

        await loginPage.open()
        await loginPage.login(
          users.invalidPasswordUser.username,
          users.invalidPasswordUser.password
        )

        const flash = await loginPage.flashText()
        assert.ok(flash.includes('Your password is invalid!'))
      },
    ],
    [
      'dropdown selects Option 1',
      async (driver) => {
        const dropdownPage = new DropdownPage(driver)
        await dropdownPage.open()
        await dropdownPage.selectByValue('1')
        const text = await dropdownPage.selectedText()
        assert.strictEqual(text, 'Option 1')
      },
    ],
    [
      'dropdown selects Option 2',
      async (driver) => {
        const dropdownPage = new DropdownPage(driver)
        await dropdownPage.open()
        await dropdownPage.selectByValue('2')
        const text = await dropdownPage.selectedText()
        assert.strictEqual(text, 'Option 2')
      },
    ],
  ]

  for (const [name, fn] of cases) {
    const ok = await runCase(name, fn)
    if (ok) passed++
    else failed++
  }

  console.log(`\nSelenium Level 2 done: ${passed} passed, ${failed} failed`)
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
