// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Авторизация
Cypress.Commands.add("login", (login, password) => {
  cy.contains("Log in").click();

  cy.get("#mail").type(login);
  cy.get("#pass").type(password);

  cy.contains("Submit").click();
});

// Открытие каталога книг
Cypress.Commands.add("openBooksCatalog", () => {
  cy.visit("/booksNode");
  cy.contains("Books list").click();
});

// Установка нужного статуса "избранного" у конкретной книги
Cypress.Commands.add(
  "changeFavoriteStatus",
  (bookTitle, author, expectedStatus) => {
    // Ждём появления нужной книги в каталоге
    cy.contains(".card", bookTitle).should("be.visible");

    cy.get(".card").then(($cards) => {
      const matchingCards = [...$cards].filter((card) => {
        const cardText = card.innerText;

        return cardText.includes(bookTitle) && cardText.includes(author);
      });

      expect(matchingCards.length).to.be.greaterThan(0);

      cy.wrap(matchingCards[matchingCards.length - 1])
        .find("button")
        .then(($button) => {
          if ($button.text().trim() !== expectedStatus) {
            cy.wrap($button).click();
          }
        })
        .should("have.text", expectedStatus);
    });
  },
);

// Добавление новой книги
Cypress.Commands.add("addBook", (title, authors) => {
  cy.contains("Add new").click();

  cy.get("#title").type(title);
  cy.get("#authors").type(authors);

  cy.contains("button[type='submit']", "Submit").click();
});
