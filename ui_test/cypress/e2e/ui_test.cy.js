describe('UI Tests', () => {

  it('Opening the main page', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Kitchen Sink').should('be.visible');
  });

  it('Go to page Actions', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Actions').click({ force: true });
    cy.url().should('include', '/commands/actions');
  });

  it('Text input', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('.action-email')
      .type('test@email.com')
      .should('have.value', 'test@email.com');
  });

  it('Click a button', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('.action-btn').click();
  });

  it('Checkbox test', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('.action-checkboxes [type="checkbox"]')
      .first()
      .check()
      .should('be.checked');
  });

});