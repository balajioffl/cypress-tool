describe('My First Suite', () => {

  it('TR0001 should load example site and type into email', () => {

    cy.visit('https://example.cypress.io')

    cy.contains('type').click()

    cy.get('.action-email')
      .type('fake@email.com')
      .should('have.value', 'fake@email.com')

  })

})