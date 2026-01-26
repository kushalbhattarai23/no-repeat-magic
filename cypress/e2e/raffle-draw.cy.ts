describe("Raffle Draw", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.goToRaffle();
  });

  it("should display the raffle draw page", () => {
    cy.contains("Raffle Draw").should("be.visible");
    cy.contains("Press Draw to begin").should("be.visible");
  });

  it("should have min and max input fields with default values", () => {
    cy.get('input#min').should("have.value", "1");
    cy.get('input#max').should("have.value", "100");
  });

  it("should draw a number when clicking Draw Number button", () => {
    cy.contains("button", "Draw Number").click();
    
    // Wait for the ball animation and check that a number is displayed
    cy.get(".raffle-ball").should("be.visible");
    cy.get(".raffle-ball span").invoke("text").should("match", /^\d+$/);
    
    // Check that the draw counter updates
    cy.contains("1 of 100 numbers drawn").should("be.visible");
  });

  it("should add drawn numbers to history", () => {
    cy.contains("button", "Draw Number").click();
    
    // History should appear with the drawn number
    cy.contains("Draw History").should("be.visible");
    cy.get(".raffle-ball-small").should("have.length", 1);
  });

  it("should not repeat numbers", () => {
    const drawnNumbers: number[] = [];
    
    // Draw 5 numbers
    for (let i = 0; i < 5; i++) {
      cy.contains("button", "Draw Number").click();
      cy.wait(600); // Wait for animation
    }
    
    // Check all numbers in history are unique
    cy.get(".raffle-ball-small").then(($balls) => {
      const numbers = [...$balls].map((ball) => parseInt(ball.textContent || "0"));
      const uniqueNumbers = [...new Set(numbers)];
      expect(numbers.length).to.equal(uniqueNumbers.length);
    });
  });

  it("should reset all drawn numbers", () => {
    // Draw a number first
    cy.contains("button", "Draw Number").click();
    cy.get(".raffle-ball").should("be.visible");
    
    // Reset
    cy.contains("button", "Reset").click();
    
    // Check reset state
    cy.contains("Press Draw to begin").should("be.visible");
    cy.contains("0 of 100 numbers drawn").should("be.visible");
  });

  it("should allow changing the number range", () => {
    cy.get('input#min').clear().type("10");
    cy.get('input#max').clear().type("20");
    
    cy.contains("0 of 11 numbers drawn").should("be.visible");
    
    cy.contains("button", "Draw Number").click();
    
    // Drawn number should be between 10 and 20
    cy.get(".raffle-ball span").invoke("text").then((text) => {
      const num = parseInt(text);
      expect(num).to.be.gte(10);
      expect(num).to.be.lte(20);
    });
  });
});
