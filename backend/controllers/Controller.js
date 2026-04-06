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
  const { voltage, current, power } = req.body;

  try {
    // 🔥 NILM Detection Logic
    let status = power > 5 ? "ON" : "OFF";

    let detectedAppliances = [];

    if (power > 5 && power < 20) detectedAppliances.push("Bulb");
    if (power >= 20 && power < 80) detectedAppliances.push("Fan");
    if (power >= 80 && power < 500) detectedAppliances.push("TV");
    if (power >= 500) detectedAppliances.push("Heater");

    const title = detectedAppliances.length > 0 
      ? detectedAppliances.join(", ") 
      : "Unknown";

    const appliance = await Appliance.create({
      title,
      voltage,
      current,
      power,
      status
    });

    // 🔥 SOCKET EMIT
    const io = req.app.get('io');
    io.emit('new_data', appliance);

    res.status(201).json(appliance);

  } catch (error) {
    res.status(400).json({ error: error.message });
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