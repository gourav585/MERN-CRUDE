const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  contect:Number
});

module.exports = mongoose.model("User", userSchema);