describe("Bingo Card Generator", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.goToBingo();
  });

  it("should display the bingo card generator page", () => {
    cy.contains("Bingo Card Generator").should("be.visible");
    cy.contains("Generate Cards").should("be.visible");
  });

  it("should have a number input for card count", () => {
    cy.get('input[type="number"]').should("be.visible");
  });

  it("should generate bingo cards when clicking Generate Cards", () => {
    cy.contains("button", "Generate Cards").click();
    
    // Check that cards are generated (look for the bingo grid)
    cy.get(".grid").should("exist");
  });

  it("should show download PDF button after generating cards", () => {
    cy.contains("button", "Generate Cards").click();
    cy.contains("button", "Download PDF").should("be.visible");
  });
});
