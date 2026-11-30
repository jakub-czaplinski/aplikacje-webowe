// Node script that removes everything from database and add a few initial values

const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("orders.sqlite");

db.exec(
  "CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, userId INTEGER NOT NULL, bookId INTEGER NOT NULL, quantity INTEGER NOT NULL)",
);
db.exec("DELETE FROM orders");
const addInitialBooks = db.prepare(
  "INSERT INTO orders (id, userId, bookId, quantity) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING",
);
addInitialBooks.run(0, 0, 1, 5);
addInitialBooks.run(1, 1, 0, 2);
addInitialBooks.run(2, 0, 0, 10);
addInitialBooks.run(3, 1, 1, 20);
db.exec("UPDATE SQLITE_SEQUENCE SET seq = 3 WHERE name = 'orders'");
