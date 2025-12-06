const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const Password = require("./models"); // Ensure models is imported correctly
const bcrypt = require("bcrypt");
dotenv.config();


function connectToDB() {
  const url = `${process.env.MONGO_URI}`;
  mongoose
    .connect(url)
    .then(() => {
      console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
      console.log("Failed to connect to MongoDB", error);
    });
}

const app = express();
const port = 3000;
app.use(bodyParser.json());
app.use(cors());

connectToDB(); // Connect to the database when the server starts

app.get("/health", (req, res) => {
  res.send("OK")
})

// Get all passwords
app.get("/", async (req, res) => {
  try {
    const passwords = await Password.find();
    console.log(passwords)
    res.json(passwords);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch passwords" });
    console.log(error.message)
  }
});

// Save a password
app.post("/", async (req, res) => {
  try {
    const password = req.body.password;
    const userData = req.body;
    const saltRounds = 10; // the number of rounds to generate salt

    const hashPassword = async (password) => {
      const hash = await bcrypt.hash(password, saltRounds);
      return hash;
    };

    const hashedPassword = await hashPassword(password);

    userData.password = hashedPassword;

    const savedPassword = await Password.create(userData);

    res.json({ success: true, result: savedPassword });
  } catch (error) {
    res.status(500).json({ error: "Failed to save password" });
  }
});

// Delete a password
app.delete("/", async (req, res) => {
  try {
    const { id } = req.body;
    const deletedPassword = await Password.findByIdAndDelete(id);
    if (deletedPassword) {
      res.json({ success: true, result: deletedPassword });
    } else {
      res.status(404).json({ error: "Password not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete password" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
