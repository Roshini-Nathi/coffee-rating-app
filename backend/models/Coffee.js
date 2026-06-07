const mongoose = require("mongoose");

const CoffeeSchema = new mongoose.Schema({
  name: String,
  votes: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Coffee", CoffeeSchema);