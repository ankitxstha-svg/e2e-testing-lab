class SecurePage {
  heading() {
    return cy.get('h2')
  }

  flashMessage() {
    return cy.get('#flash')
  }

  clickLogout() {
    cy.contains('a', 'Logout').click()
  }
}

module.exports = { SecurePage }
