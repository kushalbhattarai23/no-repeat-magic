describe("Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the home page", () => {
    cy.url().should("include", "/");
  });

  it("should have Raffle Draw tab active by default", () => {
    cy.get('[value="raffle"]').should("have.attr", "data-state", "active");
  });

  it("should switch between tabs", () => {
    // Switch to Bingo
    cy.goToBingo();
    cy.get('[value="bingo"]').should("have.attr", "data-state", "active");
    cy.contains("Bingo Card Generator").should("be.visible");
    
    // Switch back to Raffle
    cy.goToRaffle();
    cy.get('[value="raffle"]').should("have.attr", "data-state", "active");
    cy.contains("Raffle Draw").should("be.visible");
  });
});
