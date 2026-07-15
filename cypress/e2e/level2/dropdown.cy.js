const { DropdownPage } = require('../../support/pages/DropdownPage')

/**
 * LEVEL 2 - Cypress dropdown
 * New skill: interacting with <select> menus
 */

describe('Level 2 - Dropdown (Cypress + POM)', () => {
  const dropdownPage = new DropdownPage()

  beforeEach(() => {
    dropdownPage.visit()
  })

  it('selects Option 1', () => {
    dropdownPage.selectOption('1')
    dropdownPage.selectedOption().should('have.text', 'Option 1')
  })

  it('selects Option 2', () => {
    dropdownPage.selectOption('2')
    dropdownPage.selectedOption().should('have.text', 'Option 2')
  })
})
