const { By, until } = require('selenium-webdriver')

class SecurePage {
  constructor(driver) {
    this.driver = driver
  }

  async headingText() {
    const heading = await this.driver.wait(until.elementLocated(By.css('h2')), 5000)
    return heading.getText()
  }

  async flashText() {
    const flash = await this.driver.wait(until.elementLocated(By.id('flash')), 5000)
    return flash.getText()
  }

  async logout() {
    await this.driver.findElement(By.linkText('Logout')).click()
  }
}

module.exports = { SecurePage }
