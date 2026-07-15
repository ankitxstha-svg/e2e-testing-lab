const { LoginPage } = require('../../support/pages/LoginPage')
const { SecurePage } = require('../../support/pages/SecurePage')

/**
 * LEVEL 2 - Cypress
 * New skills:
 * 1) Page Object Model (LoginPage / SecurePage)
 * 2) Test data from fixtures
 * 3) Multi-step journey: login → check secure page → logout
 */

describe('Level 2 - Login journey (Cypress + POM)', () => {
  const loginPage = new LoginPage()
  const securePage = new SecurePage()

  beforeEach(() => {
    loginPage.visit()
  })

  it('logs in with fixture data and reaches Secure Area', () => {
    cy.fixture('users').then((users) => {
      loginPage.login(users.validUser.username, users.validUser.password)

      securePage.flashMessage().should('contain', 'You logged into a secure area!')
      cy.url().should('include', '/secure')
      securePage.heading().should('contain', 'Secure Area')
    })
  })

  it('logs in then logs out back to login page', () => {
    cy.fixture('users').then((users) => {
      loginPage.login(users.validUser.username, users.validUser.password)

      securePage.clickLogout()

      cy.url().should('include', '/login')
      loginPage.flashMessage().should('contain', 'You logged out of the secure area!')
    })
  })

  it('shows error for invalid password from fixture', () => {
    cy.fixture('users').then((users) => {
      loginPage.login(
        users.invalidPasswordUser.username,
        users.invalidPasswordUser.password
      )

      loginPage.flashMessage().should('contain', 'Your password is invalid!')
    })
  })
})
