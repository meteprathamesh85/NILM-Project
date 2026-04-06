const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

const applianceRoutes = require('./routes/Appliance');

dotenv.config();

const app = express();

const PORT = process.env.PORT;

app.use(cors()); // ✅ THIS FIXES YOUR ERROR
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use('/api/appliances', applianceRoutes);

app.get('/', (req, res) => {
  res.json(req.path , req.method)
  next()
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    app.listen(PORT, () => {
  console.log(`Server is running on port: http://localhost:${PORT} & connect to our db`);
});
})

  .catch((err) => {
    console.log("❌ MongoDB connection error:");
    console.log(err.message);
  });

