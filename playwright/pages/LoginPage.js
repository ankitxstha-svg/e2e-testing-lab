/**
 * LEVEL 2 idea: Page Object for Playwright
 */

class LoginPage {
  constructor(page) {
    this.page = page
    this.username = page.locator('#username')
    this.password = page.locator('#password')
    this.loginButton = page.locator('button[type="submit"]')
    this.flash = page.locator('#flash')
  }

  async goto() {
    await this.page.goto('/login')
  }

  async login(username, password) {
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginButton.click()
  }
}

module.exports = { LoginPage }
