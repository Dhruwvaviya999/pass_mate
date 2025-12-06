const mongoose = require("mongoose");

const PasswordSchema = new mongoose.Schema({
  site: String,
  username: String,
  password: String,
});

// Create the model from the schema
const Password = mongoose.model("Password", PasswordSchema);

module.exports = Password;
