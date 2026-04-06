const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const applianceSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  voltage: {
    type: String,
    required: true
  },
  current: {
    type: String,
    required: true
  },
  power: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['ON', 'OFF'],
    default: 'OFF'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('appliance', applianceSchema);