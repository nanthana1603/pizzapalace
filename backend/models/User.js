const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  contactNo: String,
  email: String,
  address: String,
  location: String
});

module.exports = mongoose.model("User", userSchema);