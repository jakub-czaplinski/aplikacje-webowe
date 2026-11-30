//---------- express setup ----------//
const express = require("express");
const app = express();
const port = 3001;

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
  host: "./orders.sqlite",
});

const connectDB = async () => {
  // Synchronize
  sequelize.sync();

  await sequelize.authenticate();
  console.log("Connected to DB");
};

const Order = sequelize.define(
  "orders",
  {
    id: {
      type: Sequelize.DataTypes.NUMBER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    userId: {
      type: Sequelize.DataTypes.NUMBER,
      allowNull: false,
    },
    bookId: {
      type: Sequelize.DataTypes.NUMBER,
      allowNull: false,
    },
    quantity: {
      type: Sequelize.DataTypes.NUMBER,
      allowNull: false,
    },
  },
  { timestamps: false },
);

//---------- helper functions ----------//
const axios = require("axios");

async function doesBookExist(bookId) {
  try {
    let response = await axios.get("http://127.0.0.1:3000/api/books/" + bookId);
    if (response.data.result === null) {
      return 1;
    }
  } catch (error) {
    return 2;
  }
  return 0;
}
//---------- endpoints ----------//

app.get("/", (req, res) => {
  res.send("Hello from orders!");
});

app.get("/api/orders/:userId", async (req, res) => {
  const userId = req.params.userId;
  const orders = await Order.findAll({ where: { userId: userId } });
  res.status(200).json(orders);
});

app.post("/api/orders", async (req, res) => {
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

  const userId = req.body.userId;
  const bookId = req.body.bookId;
  const quantity = req.body.quantity;
  if (userId === null || bookId === null || quantity === null) {
    res.status(400).json({
      result: null,
      message: "make sure your request includes: {userId, bookId, quantity}",
    });
    return;
  }

  const booksResponse = await doesBookExist(bookId);
  if (booksResponse === 2) {
    res.status(424).json({
      result: null,
      message:
        "Could not verify if book exists. Could not connect to books service",
    });
  } else if (booksResponse === 1) {
    res.status(400).json({
      result: null,
      message: "Book with id " + bookId + " does not exist",
    });
  } else if (booksResponse === 0) {
    const order = await Order.create({
      userId: userId,
      bookId: bookId,
      quantity: quantity,
    });
    res.status(201).json({ result: order.id, message: "Order added to db" });
  }
});

app.delete("/api/orders/:orderId", async (req, res) => {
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

  const orderId = req.params.orderId;
  const deletedCount = await Order.destroy({ where: { id: orderId } });

  if (deletedCount === 0) {
    res.status(400).json({
      result: false,
      message: "order with id " + orderId + " does not exist",
    });
    return;
  }
  res.status(200).json({
    result: true,
    message: "order with id " + orderId + " was deleted",
  });
});

app.patch("/api/orders/:orderId", async (req, res) => {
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

  const orderId = req.params.orderId;
  const quantity = req.body.quantity;
  if (quantity === null) {
    res.status(400).json({
      result: false,
      message: "make sure your request includes: {quantity}",
    });
    return;
  }
  const updated = await Order.update(
    {
      quantity: quantity,
    },
    {
      where: {
        id: orderId,
      },
    },
  );

  if (updated[0] === 0) {
    res.status(400).json({
      result: false,
      message: "no order with id " + orderId,
    });
    return;
  }
  res.status(200).json({
    result: true,
    message: "successfully updated order " + orderId,
  });
});
