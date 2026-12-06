// End-to-end test: a new user signs up, signs in, and does full CRUD on tasks and on their profile.
// Before running: start the backend (npm run dev in mern_project) and the frontend (npm run dev in client).

describe("WebStars Task Manager - full user flow", () => {
  const email = `cypress${Date.now()}@test.com`;
  const password = "secret123";

  it("signs up, signs in, manages tasks and deletes the account", () => {
    // Home page
    cy.visit("/");
    cy.contains("h1", "WebStars Task Management System");

    // Sign up
    cy.contains("Get started").click();
    cy.get("input[name=name]").type("Cypress User");
    cy.get("input[name=email]").type(email);
    cy.get("input[name=password]").type(password);
    cy.contains("button", "Submit").click();

    // Sign in
    cy.url().should("include", "/signin");
    cy.get("input[name=email]").type(email);
    cy.get("input[name=password]").type(password);
    cy.contains("button", "Submit").click();
    cy.contains("Welcome back, Cypress User!");

    // Create a task
    cy.contains("a", "My Tasks").click();
    cy.get("input[name=title]").type("Write E2E test");
    cy.get("textarea[name=description]").type("Created by Cypress");
    cy.get("input[name=dueDate]").type("2030-01-15");
    cy.get("select[name=priority]").select("High");
    cy.contains("button", "Add task").click();
    cy.contains(".task", "Write E2E test").should("contain", "High");

    // Mark it completed
    cy.contains(".task", "Write E2E test").contains("Mark completed").click();
    cy.contains(".task", "Write E2E test").should("contain", "completed");
    cy.screenshot("tasks-crud-passed");

    // Edit the task
    cy.contains(".task", "Write E2E test").contains("Edit").click();
    cy.get("input[name=title]").clear().type("Write E2E test (edited)");
    cy.contains("button", "Update task").click();
    cy.contains(".task", "Write E2E test (edited)");

    // Delete the task (Cypress accepts the confirm box automatically)
    cy.contains(".task", "Write E2E test (edited)").contains("Delete").click();
    cy.contains("Write E2E test (edited)").should("not.exist");

    // Update the profile
    cy.contains("a", "My Profile").click();
    cy.contains("button", "Edit profile").click();
    cy.get("input[name=name]").clear().type("Cypress Edited");
    cy.contains("button", "Save").click();
    cy.contains("Profile updated!");
    cy.contains("Hi, Cypress Edited");

    // Delete the account
    cy.contains("button", "Delete account").click();
    cy.contains("Get started");
  });
});
