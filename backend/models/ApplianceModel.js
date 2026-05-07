const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const applianceSchema = new Schema({
  title: {
    type: String,
    required: true
  },

  voltage: {
    type: Number,
    required: true
  },

  current: {
    type: Number,
    required: true
  },

  power: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ['ON', 'OFF'],
    default: 'OFF'
  },

  accuracy: {
    type: Number,
    default: 0
  }

}, {
  timestamps: true
});

module.exports = mongoose.model('appliance', applianceSchema);