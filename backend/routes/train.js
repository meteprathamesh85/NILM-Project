const express = require("express");
const router = express.Router();

const { spawn } = require("child_process");
const path = require("path");

router.post("/", async (req, res) => {

    try {

        const backendPath = path.join(__dirname, "..");

        const pythonProcess = spawn(
            "python",
            ["-m", "ml.training.train_model"],
            {
                cwd: backendPath
            }
        );

        pythonProcess.stdout.on("data", (data) => {
            console.log(`TRAIN OUTPUT: ${data}`);
        });

        pythonProcess.stderr.on("data", (data) => {
            console.error(`PY ERR: ${data}`);
        });

        pythonProcess.on("close", (code) => {
            console.log(`Training process exited with code ${code}`);
        });

        res.json({
            success: true,
            message: "Model training started"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }

});

module.exports = router;