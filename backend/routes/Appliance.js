const express = require('express');

const {
  createappliance,
  getappliance,
  getappliances,
  deleteappliance,
  updateappliance
} = require('../controllers/Controller');

const router = express.Router();


// ✅ GET all appliances
router.get('/', getappliances);


// ✅ GET single appliance
router.get('/:id', getappliance);


// ✅ POST (ESP32 + form)
router.post('/', createappliance);


// ✅ DELETE
router.delete('/:id', deleteappliance);


// ✅ PATCH (status / update)
router.patch('/:id', updateappliance);


module.exports = router;