const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const applianceRoutes = require('./routes/Appliance');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ routes
app.use('/api/appliances', applianceRoutes);

app.get('/', (req, res) => {
  res.json({ message: "API is running" });
});

// ✅ create server for socket
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://10.253.50.152:3000"]
  }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// 🔥 make io accessible in routes
app.set('io', io); // 🔥 important

// ✅ connect DB + start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}  & connect to our db`);
  });
})
.catch((err) => {
  console.log("❌ MongoDB connection error:");
  console.log(err.message);
});
