const express = require("express");
const router = express.Router();

const LocalDirectory = require("../models/LocalDirectory");

router.post("/add", async (req, res) => {
  try {
    const { category, name, mobile } = req.body;

    const contact = new LocalDirectory({
      category,
      name,
      mobile,
    });

    await contact.save();

    res.status(201).json({
      message: "Contact added successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.get("/", async (req, res) => {
  try {
    const contacts = await LocalDirectory.find();

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;