class DropdownPage {
  constructor(page) {
    this.page = page
    this.dropdown = page.locator('#dropdown')
  }

  async goto() {
    await this.page.goto('/dropdown')
  }

  async selectByValue(value) {
    await this.dropdown.selectOption(value)
  }

  selectedOption() {
    return this.dropdown.locator('option:checked')
  }
}

module.exports = { DropdownPage }
