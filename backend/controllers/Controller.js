const Appliance = require('../models/ApplianceModel');
const mongoose = require('mongoose');


// ✅ GET ALL appliances
exports.getappliances = async (req, res) => {
  try {
    const appliances = await Appliance.find({}).sort({ createdAt: -1 });
    res.status(200).json(appliances);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ GET SINGLE appliance
exports.getappliance = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such appliance' });
  }

  try {
    const appliance = await Appliance.findById(id);

    if (!appliance) {
      return res.status(404).json({ error: 'No such appliance' });
    }

    res.status(200).json(appliance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// ✅ CREATE appliance (🔥 NILM + socket)
exports.createappliance = async (req, res) => {
  const { voltage, current } = req.body;

  const power = voltage * current;

  // 🔥 call ML API
  const axios = require("axios");

  let predicted = "unknown";

  try {
    const response = await axios.post("http://localhost:4000/predict", {
      voltage,
      current
    });
    predicted = response.data.appliance;
  } catch (err) {
    console.log("ML error:", err.message);
  }

  const status = power > 5 ? "ON" : "OFF";

  try {
    let appliance = await Appliance.findOne({ title: predicted });

    if (appliance) {
      // ✅ UPDATE existing
      appliance = await Appliance.findByIdAndUpdate(
        appliance._id,
        { voltage, current, power, status },
        { new: true }
      );
    } else {
      // ✅ CREATE only once
      appliance = await Appliance.create({
        title: predicted,
        voltage,
        current,
        power,
        status
      });
    }

    // 🔥 socket emit
    const io = req.app.get("io");
    io.emit("new_data", appliance);

    res.status(200).json(appliance);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ DELETE appliance
exports.deleteappliance = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such appliance' });
  }

  try {
    const appliance = await Appliance.findByIdAndDelete(id);

    if (!appliance) {
      return res.status(404).json({ error: 'No such appliance' });
    }

    res.status(200).json(appliance);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ UPDATE appliance (🔥 socket)
exports.updateappliance = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such appliance' });
  }

  try {
    const appliance = await Appliance.findOneAndUpdate(
      { _id: id },
      { ...req.body },
      { new: true }
    );

    if (!appliance) {
      return res.status(404).json({ error: 'No such appliance' });
    }

    // 🔥 SOCKET EMIT
    const io = req.app.get('io');
    io.emit('update_data', appliance);

    res.status(200).json(appliance);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};