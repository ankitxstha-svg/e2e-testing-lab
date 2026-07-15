const { By, until } = require('selenium-webdriver')

class LoginPage {
  constructor(driver) {
    this.driver = driver
  }

  async open() {
    await this.driver.get('https://the-internet.herokuapp.com/login')
  }

  async login(username, password) {
    await this.driver.findElement(By.id('username')).clear()
    await this.driver.findElement(By.id('username')).sendKeys(username)
    await this.driver.findElement(By.id('password')).clear()
    await this.driver.findElement(By.id('password')).sendKeys(password)
    await this.driver.findElement(By.css('button[type="submit"]')).click()
  }

  async flashText() {
    const flash = await this.driver.wait(until.elementLocated(By.id('flash')), 5000)
    return flash.getText()
  }
}

module.exports = { LoginPage }
