const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  detectedSeason: { type: String, default: "Not Analyzed yet" }, // Default jab tak scan na ho
});

module.exports = mongoose.model("User", UserSchema);
