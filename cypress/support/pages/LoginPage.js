/**
 * LEVEL 2 idea: Page Object
 *
 * Kid version:
 * Instead of repeating "find #username" everywhere,
 * put page pieces in one box called LoginPage.
 *
 * Test becomes: loginPage.login(user, pass)
 */

class LoginPage {
  visit() {
    cy.visit('/login')
  }

  typeUsername(username) {
    cy.get('#username').clear().type(username)
  }

  typePassword(password) {
    cy.get('#password').clear().type(password)
  }

  clickLogin() {
    cy.get('button[type="submit"]').click()
  }

  login(username, password) {
    this.typeUsername(username)
    this.typePassword(password)
    this.clickLogin()
  }

  flashMessage() {
    return cy.get('#flash')
  }
}

module.exports = { LoginPage }
