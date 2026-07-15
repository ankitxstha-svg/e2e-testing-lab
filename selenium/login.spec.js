/**
 * SELENIUM - beginner demo
 * Same mission as Cypress/Playwright
 *
 * Selenium is older. You drive Chrome more "by hand":
 * open browser → find boxes → type → click → check text
 *
 * Tip: Selenium Manager (built into Selenium 4) finds the right ChromeDriver
 * for your installed Chrome automatically.
 */

const { Builder, By, until } = require('selenium-webdriver')
const chrome = require('selenium-webdriver/chrome')
const assert = require('assert')

async function run() {
  const options = new chrome.Options()
  // Headless = no visible Chrome window (good for scripts/demos)
  options.addArguments('--headless=new', '--window-size=1280,800')

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build()

  let passed = 0
  let failed = 0

  try {
    // ---- Test 1: valid login ----
    try {
      await driver.get('https://the-internet.herokuapp.com/login')
      await driver.findElement(By.id('username')).sendKeys('tomsmith')
      await driver.findElement(By.id('password')).sendKeys('SuperSecretPassword!')
      await driver.findElement(By.css('button[type="submit"]')).click()

      const flash = await driver.wait(until.elementLocated(By.id('flash')), 5000)
      const text = await flash.getText()
      assert.ok(
        text.includes('You logged into a secure area!'),
        `Expected success message, got: ${text}`
      )

      const url = await driver.getCurrentUrl()
      assert.ok(url.includes('/secure'), `Expected /secure URL, got: ${url}`)

      console.log('✅ PASS: valid login')
      passed++
    } catch (err) {
      console.error('❌ FAIL: valid login')
      console.error(err.message)
      failed++
    }

    // ---- Test 2: wrong password ----
    try {
      await driver.get('https://the-internet.herokuapp.com/login')
      await driver.findElement(By.id('username')).sendKeys('tomsmith')
      await driver.findElement(By.id('password')).sendKeys('wrong-password')
      await driver.findElement(By.css('button[type="submit"]')).click()

      const flash = await driver.wait(until.elementLocated(By.id('flash')), 5000)
      const text = await flash.getText()
      assert.ok(
        text.includes('Your password is invalid!'),
        `Expected error message, got: ${text}`
      )

      console.log('✅ PASS: wrong password shows error')
      passed++
    } catch (err) {
      console.error('❌ FAIL: wrong password shows error')
      console.error(err.message)
      failed++
    }
  } finally {
    await driver.quit()
  }

  console.log(`\nSelenium done: ${passed} passed, ${failed} failed`)
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
