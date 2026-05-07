const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");
const path = require("path");

router.post("/", async (req, res) => {
  try {
    const scriptPath = path.join(__dirname, "../ml/training/train_model.py");

    const python = spawn("python", [scriptPath]);

    let output = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (err) => {
      console.error("PY ERR:", err.toString());
    });

    python.on("close", (code) => {
      console.log("TRAIN OUTPUT:", output);
      res.json({ message: "Model retrained successfully" });
    });

  } catch (err) {
    res.status(500).json({ error: "Training failed" });
  }
});

module.exports = router;