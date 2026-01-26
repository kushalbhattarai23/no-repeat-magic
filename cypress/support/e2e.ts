// Cypress E2E Support File
// This file runs before every E2E test

// Import commands
import "./commands";

// Prevent uncaught exceptions from failing tests
Cypress.on("uncaught:exception", (err) => {
  // Ignore ResizeObserver errors and speech synthesis errors
  if (
    err.message.includes("ResizeObserver") ||
    err.message.includes("speechSynthesis")
  ) {
    return false;
  }
  return true;
});
