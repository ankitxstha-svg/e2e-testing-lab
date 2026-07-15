const { By, until, Select } = require('selenium-webdriver')

class DropdownPage {
  constructor(driver) {
    this.driver = driver
  }

  async open() {
    await this.driver.get('https://the-internet.herokuapp.com/dropdown')
  }

  async selectByValue(value) {
    const element = await this.driver.wait(until.elementLocated(By.id('dropdown')), 5000)
    const select = new Select(element)
    await select.selectByValue(value)
  }

  async selectedText() {
    const element = await this.driver.findElement(By.id('dropdown'))
    const select = new Select(element)
    const option = await select.getFirstSelectedOption()
    return option.getText()
  }
}

module.exports = { DropdownPage }
