const express = require("express");
const router = express.Router();
const Appliance = require("../models/ApplianceModel");

router.get("/", async (req, res) => {
  const data = await Appliance.find({});

  const total = data.length;

  const correct = data.filter(d => d.accuracy === 1).length;

  const accuracy = total ? (correct / total) * 100 : 0;

  res.json({
    total,
    correct,
    accuracy
  });
});

module.exports = router;