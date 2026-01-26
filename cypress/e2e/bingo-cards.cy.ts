describe("Bingo Card Generator", () => {
  beforeEach(() => {
    cy.visit("/");

  });

  it("should display the bingo card generator page", () => {
    cy.contains("Raffle Draw").should("be.visible");
    cy.contains("Draw Number").should("be.visible");
  });

  it("should have a number input for card count", () => {
    cy.get('input[type="number"]').should("be.visible");
  });

  it
  ("should generate bingo cards when clicking Generate Cards", () => {
	cy.get('#radix-\\:r0\\:-trigger-bingo').click();
	cy.contains("Bingo Card Generator").should("be.visible");
	cy.get('.bg-primary').click();
    cy.contains('button', 'Clear')
  .should('be.visible')
  .and('not.be.disabled');
    
  });
it('should generate the correct number of bingo cards', () => {
  cy.get('#radix-\\:r0\\:-trigger-bingo').click();
  cy.contains('Bingo Card Generator').should('be.visible');

  cy.get('#cardCount')
    .invoke('val')
    .then((count) => {
      const cardCount = Number(count);

      cy.contains('button', `Generate ${cardCount} Cards`)
        .should('not.be.disabled')
        .click();

      // Assert number of cards rendered
      cy.contains(`Card #${cardCount}`);
    });
});

  it("should show download PDF button after generating cards", () => {
	cy.get('#radix-\\:r0\\:-trigger-bingo').click();
	cy.contains("Bingo Card Generator").should("be.visible");
	cy.get('#cardCount')
    .invoke('val')
    .then((count) => {
      const cardCount = Number(count);

      cy.contains('button', `Generate ${cardCount} Cards`)
        .should('not.be.disabled')
        .click();

      // Assert number of cards rendered
      cy.contains(`Card #${cardCount}`);
    });
	cy.get('.bg-secondary').click();
    cy.contains('button', 'Download PDF')
  .should('be.visible')
  .and('not.be.disabled');
  
  });
});

