const mongoose = require("mongoose");

const remainderSchema = new mongoose.Schema({
  plantName: { type: String, required: true },
  remainderDate: { type: Date, required: true },
});

module.exports = mongoose.model("Remainder", remainderSchema);
