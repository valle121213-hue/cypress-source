describe("Login tests", () => {
  // Тест 1. Успешная авторизация
  it("Should successfully login", () => {
    cy.visit("/booksNode");

    cy.login("test@test.com", "test");

    cy.contains("Добро пожаловать test@test.com").should("be.visible");
  });

  // Тест 2. Авторизация с пустым логином
  it("Should not login with empty login", () => {
    cy.visit("/");

    cy.contains("Log in").click();

    cy.get("#mail").type(" ");
    cy.get("#pass").type("test");

    cy.contains("Submit").click();

    cy.get("#mail").then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
      expect($input[0].validationMessage).to.not.be.empty;
    });
  });

  // Тест 3. Авторизация с пустым паролем
  it("Should not login with empty password", () => {
    cy.visit("/");

    cy.contains("Log in").click();

    cy.get("#mail").type("test@test.com");

    cy.contains("Submit").click();

    cy.get("#pass").then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
      expect($input[0].validationMessage).to.not.be.empty;
    });
  });
});
