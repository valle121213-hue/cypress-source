describe("Favorites tests", () => {
  const bookTitle = "Мастер и Маргарита";
  const author = "Михаил Булгаков";

  // Авторизуемся перед каждым тестом
  beforeEach(() => {
    cy.visit("/");
    cy.login("test@test.com", "test");
  });

  // Тест 1. Добавление книги и проверка в каталоге
  it("Should add a book and display it in the catalog", () => {
    cy.addBook(bookTitle, author);
    cy.openBooksCatalog();

    cy.contains(".card", bookTitle).should("be.visible");
    cy.contains(".card", author).should("be.visible");
  });

  // Тест 2. Добавление книги в избранное
  it("Should add a book to favorites", () => {
    cy.openBooksCatalog();

    cy.changeFavoriteStatus(bookTitle, author, "Delete from favorite");

    cy.visit("/favorites");

    cy.contains(bookTitle).should("be.visible");
    cy.contains(author).should("be.visible");
  });

  // Тест 3. Удаление книги из избранного
  it("Should remove a book from favorites", () => {
    cy.openBooksCatalog();

    cy.changeFavoriteStatus(bookTitle, author, "Add to favorite");

    cy.visit("/favorites");

    cy.contains(bookTitle).should("not.exist");
  });
});
