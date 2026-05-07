const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const trainRoute = require("./routes/train");
const cron = require("node-cron");

const predictionRoute = require("./routes/prediction");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use("/train", trainRoute);

// every 10 minutes
cron.schedule("*/10 * * * *", () => {
  console.log("⏳ Auto retraining...");
  // call internal API
  require("axios").post("http://localhost:4000/train");
});

// ✅ ONLY THIS ROUTE
app.use("/predict", predictionRoute);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("Frontend connected:", socket.id);
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("✅ MongoDB Connected");

  server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.log("MongoDB Error:", err);
});