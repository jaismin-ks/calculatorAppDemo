describe("Calculator E2E Tests", () => {

  beforeEach(() => {
    cy.visit("http://localhost:3000");
    cy.get('[data-cy=btn-clear]').click();
  });

  it("Addition: 12 + 28 = 40", () => {
    cy.get('[data-cy=btn-1]').click();
    cy.get('[data-cy=btn-2]').click();
    cy.get('[data-cy=btn-add]').click();
    cy.get('[data-cy=btn-2]').click();
    cy.get('[data-cy=btn-8]').click();
    cy.get('[data-cy=btn-equals]').click();
    cy.get('[data-cy=display]').should('have.text', '40');
  });

  it("Subtraction: 5 - 9 = -4", () => {
    cy.get('[data-cy=btn-5]').click();
    cy.get('[data-cy=btn-sub]').click();
    cy.get('[data-cy=btn-9]').click();
    cy.get('[data-cy=btn-equals]').click();
    cy.get('[data-cy=display]').should('have.text', '-4');
  });

  it("Multiplication: 12 * 5 = 60", () => {
    cy.get('[data-cy=btn-1]').click();
    cy.get('[data-cy=btn-2]').click();
    cy.get('[data-cy=btn-mul]').click();
    cy.get('[data-cy=btn-5]').click();
    cy.get('[data-cy=btn-equals]').click();
    cy.get('[data-cy=display]').should('have.text', '60');
  });

  it("Division: 100 / 4 = 25", () => {
    cy.get('[data-cy=btn-1]').click();
    cy.get('[data-cy=btn-0]').click();
    cy.get('[data-cy=btn-0]').click();
    cy.get('[data-cy=btn-div]').click();
    cy.get('[data-cy=btn-4]').click();
    cy.get('[data-cy=btn-equals]').click();
    cy.get('[data-cy=display]').should('have.text', '25');
  });

  it("Clear functionality: 99 -> C -> 0", () => {
    cy.get('[data-cy=btn-9]').click();
    cy.get('[data-cy=btn-9]').click();
    cy.get('[data-cy=btn-clear]').click();
    cy.get('[data-cy=display]').should('have.text', '0');
  });

});