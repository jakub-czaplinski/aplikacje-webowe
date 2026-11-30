// Node script that removes everything from database and add a few initial values

const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("users.sqlite");

db.exec(
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, password TEXT NOT NULL)",
);
db.exec("DELETE FROM users");
const addInitialBooks = db.prepare(
  "INSERT INTO users (id, email, password) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING",
);
addInitialBooks.run(
  0,
  "admin@example.com",
  "$2b$10$EYJ4vpT8W.VwiHgGGqgiW.x4x5h1wP7hhQKasTHPfaKlFISLXhOAm",
); //password = 1234
db.exec("UPDATE SQLITE_SEQUENCE SET seq = 0 WHERE name = 'users'");
