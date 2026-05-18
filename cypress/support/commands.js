import './commands'

Cypress.Commands.add('clicar', (elemento) => {
  cy.get(elemento)
    .should('be.visible')
    .click()
})

Cypress.Commands.add('clicarValidar', (elemento, texto) => {
  cy.get(elemento)
    .should('be.visible')
    .click()

    cy.contains(texto)
    .should('be.visible')
})

Cypress.Commands.add('digitar', (elemento, texto) => {
  cy.get(elemento)
    .should('be.visible')
    .clear()
    .type(texto)
})

Cypress.Commands.add('validarTexto', (texto) => {
  cy.contains(texto)
    .should('be.visible')
})

Cypress.Commands.add(
  'digitarComValidacao',
  (elemento, texto) => {
    cy.get(elemento)
      .should('be.visible')
      .clear()
      .type(texto)
      .should('have.value', texto)

  }
)

Cypress.Commands.add('acessarHome', () => {
  cy.intercept('GET', '/').as('getHome')
  cy.visit('/')
  cy.wait('@getHome')
  cy.url().should('include', 'automationexercise')
  cy.contains('AutomationExercise').should('be.visible')
})

Cypress.Commands.add('selecionarRadio', (selector) => {
  cy.get(selector)
    .should('exist')
    .check()
})