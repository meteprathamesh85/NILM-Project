const express = require("express");
const router = express.Router();
const Appliance = require("../models/ApplianceModel");

router.get("/", async (req, res) => {
  const data = await Appliance.find({}).sort({ createdAt: 1 });

  const history = data.map(d => ({
    name: d.title,
    power: d.power,
    time: d.createdAt
  }));

  res.json(history);
});

module.exports = router;