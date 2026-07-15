class DropdownPage {
  visit() {
    cy.visit('/dropdown')
  }

  selectOption(value) {
    cy.get('#dropdown').select(value)
  }

  selectedOption() {
    return cy.get('#dropdown option:selected')
  }
}

module.exports = { DropdownPage }
