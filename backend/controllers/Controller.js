const Appliance = require('../models/ApplianceModel');

const mongoose = require('mongoose');

//all appliances
exports.getappliances = async (req, res) => {
    const appliances = await Appliance.find({}).sort({ createdAt: -1 });

    if (!appliances) {
        return res.status(404).json({ error: 'No appliances found' });
    }
    res.status(200).json(appliances);
}

//single appliance
exports.getappliance = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such appliance' });
    }
    const appliance = await Appliance.findById(id);

    if (!appliance) {
        return res.status(404).json({ error: 'No such appliance' });
    }
    res.status(200).json(appliance);

}

//create a new appliance
exports.createappliance = async (req, res) => {
    const { voltage, current, power } = req.body;

    // 🔥 NILM Detection Logic
    let title = "Unknown";
    let status = "OFF";

    if (power > 5) status = "ON";

    if (power > 5 && power < 20) title = "Bulb";
    else if (power >= 20 && power < 80) title = "Fan";
    else if (power >= 200 && power < 350) title = "Desktop PC";
    else if (power >= 80 && power < 1500) title = "Heater";

    try {
        const appliance = await Appliance.create({
            title,
            voltage,
            current,
            power,
            status
        });

        res.status(201).json(appliance);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

//delete a appliance
exports.deleteappliance = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such appliance' });
    }

    const appliance = await Appliance.findByIdAndDelete(id);

    if (!appliance) {
        return res.status(404).json({ error: 'No such appliance' });
    }

    res.status(200).json(appliance);
};


//update a appliance
exports.updateappliance = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such appliance' });
    }

    const appliance = await Appliance.findOneAndUpdate({ _id: id }, {...req.body }, { new: true });

    if (!appliance) {
        return res.status(404).json({ error: 'No such appliance' });
    }

    res.status(200).json(appliance);
};
