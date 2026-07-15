/**
 * CYPRESS - beginner demo
 * Mission: open login page, type user+password, click login, check result
 *
 * Think of Cypress like: "tell the browser what to do, then check what you see"
 */

describe('Login page (Cypress)', () => {
  // Before each tiny test, start on the login page
  beforeEach(() => {
    cy.visit('/login')
  })

  it('logs in with a valid username and password', () => {
    // Find the username box and type into it
    cy.get('#username').type('tomsmith')

    // Find the password box and type into it
    cy.get('#password').type('SuperSecretPassword!')

    // Click the Login button
    cy.get('button[type="submit"]').click()

    // Check the green success message shows up
    cy.get('#flash').should('contain', 'You logged into a secure area!')

    // Check the URL changed to the secure page
    cy.url().should('include', '/secure')
  })

  it('shows an error with a wrong password', () => {
    cy.get('#username').type('tomsmith')
    cy.get('#password').type('wrong-password')
    cy.get('button[type="submit"]').click()

    // Check the red error message shows up
    cy.get('#flash').should('contain', 'Your password is invalid!')
  })
})
