describe("Raffle Draw", () => {
  beforeEach(() => {
    cy.visit("/");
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
    cy.contains("button", "Draw Number")
      .scrollIntoView()
      .click();

    cy.get(".raffle-ball")
      .scrollIntoView()
      .should("be.visible");

    cy.get(".raffle-ball span")
      .invoke("text")
      .should("match", /^\d+$/);

    cy.contains("1 of 100 numbers drawn").should("be.visible");
  });

  it("should add drawn numbers to history", () => {
    cy.contains("button", "Draw Number")
      .scrollIntoView()
      .click();

    cy.contains("Draw History")
      .scrollIntoView()
      .should("be.visible");

    cy.get(".raffle-ball-small")
      .scrollIntoView()
      .should("have.length", 1);
  });

 
  it("should reset all drawn numbers", () => {
    cy.contains("button", "Draw Number")
      .scrollIntoView()
      .click();

    cy.get(".raffle-ball")
      .scrollIntoView()
      .should("be.visible");

    cy.contains("button", "Reset")
      .scrollIntoView()
      .click();

    cy.contains("Press Draw to begin")
      .scrollIntoView()
      .should("be.visible");

    cy.contains("0 of 100 numbers drawn")
      .scrollIntoView()
      .should("be.visible");
  });
});
