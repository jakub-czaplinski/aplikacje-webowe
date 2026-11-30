// Node script that removes everything from database and add a few initial values

const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("books.sqlite");

db.exec(
  "CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, author TEXT NOT NULL, year INTEGER NOT NULL)",
);
db.exec("DELETE FROM books");
const addInitialBooks = db.prepare(
  "INSERT INTO books (id, title, author, year) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING",
);
addInitialBooks.run(0, "Atlas grzybów", "Helmut Grunert", "2026");
addInitialBooks.run(1, "Lalka", "Bolesław Prus", "1890");
db.exec("UPDATE SQLITE_SEQUENCE SET seq = 1 WHERE name = 'books'");
