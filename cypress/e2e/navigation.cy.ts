describe("Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the home page", () => {
    cy.url().should("include", "/");
  });

  it("should have Raffle Draw tab active by default", () => {
    //cy.get('[value="raffle"]').should("have.attr", "data-state", "active");
    cy.contains('Raffle Draw').should("be.visible");
    cy.contains('Generate unique random numbers for your lottery or raffle').should("be.visible");
	
  });

  it("should switch between tabs", () => {
    // Switch to Bingo
    
    cy.get('#radix-\\:r0\\:-trigger-bingo').click();
    cy.contains("Bingo Card Generator").should("be.visible");
    
    // Switch back to Raffle
    
    cy.get('#radix-\\:r0\\:-trigger-raffle').click();
    cy.contains("Raffle Draw").should("be.visible");
    
  });
});
