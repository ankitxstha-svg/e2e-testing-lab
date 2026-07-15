class SecurePage {
  constructor(page) {
    this.page = page
    this.heading = page.locator('h2')
    this.flash = page.locator('#flash')
    this.logoutLink = page.getByRole('link', { name: 'Logout' })
  }

  async logout() {
    await this.logoutLink.click()
  }
}

module.exports = { SecurePage }
