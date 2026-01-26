// Custom Cypress commands

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Navigate to the Raffle Draw tab
       */
      goToRaffle(): Chainable<void>;
      /**
       * Navigate to the Bingo Cards tab
       */
      goToBingo(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("goToRaffle", () => {
  cy.get('[value="raffle"]').click();
});

Cypress.Commands.add("goToBingo", () => {
  cy.get('[value="bingo"]').click();
});

export {};
