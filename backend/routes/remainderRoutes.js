const express = require("express");
const router = express.Router();
const Remainder = require("../models/Remainder");

// Get all remainders
router.get("/", async (req, res) => {
  try {
    const remainders = await Remainder.find();
    res.json(remainders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new remainder
router.post("/", async (req, res) => {
  try {
    const { plantName, remainderDate } = req.body;
    const newRemainder = new Remainder({ plantName, remainderDate });
    await newRemainder.save();
    res.status(201).json(newRemainder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
