//---------- express setup ----------//
const express = require("express");
const app = express();
const port = 3002;

app.use(express.json());

app.listen(port, () => {
  console.log(`Server running on http://127.0.0.1:${port}`);
});

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const SECRET = "superHiperMegaSecretKeyIn.gitingore";

//---------- database setup ----------//
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  host: "./users.sqlite",
});

const connectDB = async () => {
  // Synchronize
  sequelize.sync();

  await sequelize.authenticate();
  console.log("Connected to DB");
};

const User = sequelize.define(
  "users",
  {
    id: {
      type: Sequelize.DataTypes.NUMBER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    email: {
      type: Sequelize.DataTypes.STRING(180),
      allowNull: false,
    },
    password: {
      type: Sequelize.DataTypes.STRING(180),
      allowNull: false,
    },
  },
  { timestamps: false },
);

//---------- endpoints ----------//

app.get("/", (req, res) => {
  res.send("Hello from users!");
});

app.post("/api/login", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  if (email === null || password === null) {
    res.status(400).json({
      result: null,
      message: "make sure your request includes: {email, password}",
    });
    return;
  }
  const user = await User.findOne({
    where: {
      email: email,
    },
  });
  if (!user) {
    res.status(400).json({
      result: false,
      message: "invalid credentials",
    });
    return;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(400).json({
      result: false,
      message: "invalid credentials",
    });
    return;
  }

  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: "1h" });
  res.json({
    token,
  });
});

app.post("/api/register", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  if (email === null || password === null) {
    res.status(400).json({
      result: null,
      message: "make sure your request includes: {email, password}",
    });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  User.create({
    email: email,
    password: hashedPassword,
  });

  res.status(201).json({
    result: true,
    message: "Account successfully created",
  });
});
