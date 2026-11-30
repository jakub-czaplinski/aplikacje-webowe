//---------- express setup ----------//
const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.listen(port, () => {
  console.log(`Server running on http://127.0.0.1:${port}`);
});

const jwt = require("jsonwebtoken");
const SECRET = "superHiperMegaSecretKeyIn.gitingore";

//---------- database setup ----------//
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  host: "./books.sqlite",
});

const connectDB = async () => {
  // Synchronize
  sequelize.sync();

  await sequelize.authenticate();
  console.log("Connected to DB");
};

const Book = sequelize.define(
  "books",
  {
    id: {
      type: Sequelize.DataTypes.NUMBER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    title: {
      type: Sequelize.DataTypes.STRING(180),
      allowNull: false,
    },
    author: {
      type: Sequelize.DataTypes.STRING(80),
      allowNull: false,
    },
    year: {
      type: Sequelize.DataTypes.NUMBER,
      allowNull: false,
    },
  },
  { timestamps: false },
);

//---------- endpoints ----------//

app.get("/", (req, res) => {
  res.send("Hello from books!");
});

app.get("/api/books", async (req, res) => {
  const books = await Book.findAndCountAll();
  res.status(200).json(books);
});

app.get("/api/books/:bookId", async (req, res) => {
  const bookId = req.params.bookId;
  const book = await Book.findByPk(bookId);
  if (book === null) {
    res.status(200).json({
      result: null,
      message: "book with id " + bookId + " does not exist",
    });
    return;
  }
  res.status(200).json({
    result: book,
    message: "",
  });
});

app.post("/api/books", async (req, res) => {
  let token = req.headers.authorization;
  if (token) token = token.split(" ")[1];
  if (!token) {
    res
      .status(401)
      .json({ result: null, message: "no token provided. Visit users" });
    return;
  }

  try {
    const decoded = jwt.verify(token, SECRET);
  } catch (error) {
    res
      .status(401)
      .json({ result: null, message: "invalid token. Visit users" });
    return;
  }

  const title = req.body.title;
  const author = req.body.author;
  const year = req.body.year;
  if (title === null || author === null || year === null) {
    res.status(400).json({
      result: null,
      message: "make sure your request includes: {title, author, year}",
    });
    return;
  }

  const book = await Book.create({ title: title, author: author, year: year });
  res.status(201).json({ result: book.id, message: "Book added" });
});

app.delete("/api/books/:bookId", async (req, res) => {
  let token = req.headers.authorization;
  if (token) token = token.split(" ")[1];
  if (!token) {
    res
      .status(401)
      .json({ result: null, message: "no token provided. Visit users" });
    return;
  }

  try {
    const decoded = jwt.verify(token, SECRET);
  } catch (error) {
    res
      .status(401)
      .json({ result: null, message: "invalid token. Visit users" });
    return;
  }

  const bookId = req.params.bookId;
  const deletedCount = await Book.destroy({ where: { id: bookId } });
  if (deletedCount === 0) {
    res.status(400).json({
      result: false,
      message: "book with id " + bookId + " does not exist",
    });
    return;
  }
  res
    .status(200)
    .json({ result: true, message: "book with id " + bookId + " was deleted" });
});
