const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");
const path = require("path");

const Appliance = require("../models/ApplianceModel");

router.post("/", async (req, res) => {
  console.log("🔥 RECEIVED:", req.body);
  try {
    console.log("REQ BODY:", req.body);

    const { voltage, current } = req.body;
    const power = voltage * current;

    // ✅ run python
    const scriptPath = path.join(__dirname, "../ml/predict_runner.py");

    const python = spawn("python", [scriptPath, voltage, current]);

    let output = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    // ✅ THIS MUST BE INSIDE ROUTE
    python.on("close", async () => {

      console.log("RAW PYTHON OUTPUT:", output);

      let lines = output.trim().split("\n");
      let applianceName = lines[lines.length - 1].trim();

      if (!applianceName) {
        applianceName = "Bulb";
      }

      console.log("FINAL APPLIANCE:", applianceName);

      const status = power > 20 ? "ON" : "OFF";

      let appliance = await Appliance.findOne({ title: applianceName });

      if (appliance) {
        appliance = await Appliance.findByIdAndUpdate(
          appliance._id,
          { voltage, current, power, status },
          { new: true }
        );
      } else {
        appliance = await Appliance.create({
          title: applianceName,
          voltage,
          current,
          power,
          status
        });
      }

      // ✅ SOCKET EMIT
      const io = req.app.get("io");
      io.emit("new_data", appliance);

      console.log("EMITTING:", appliance);

      res.json(appliance);
    });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: "Prediction failed" });
  }
});

module.exports = router;