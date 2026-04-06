const express = require('express');
const appliance = require('../models/ApplianceModel');
const { createappliance, getappliance,getappliances, deleteappliance, updateappliance } = require('../controllers/Controller');


const router = express.Router();


/**
 * route: ./api/workouts
 * method: GET
 * description: Get all workouts
 * access: Public
 * parameters: none
 */
router.get('/', getappliances);

/**
 * route: ./api/workouts/:id
 * method: GET
 * description: Get a single workout by its ID
 * access: Public
 * parameters: id
 */
router.get('/:id', getappliance);


/**
 * // POST (ESP32 will use this)
 * route: ./api/workouts
 * method: post
 * description: create/add a new workout
 * access: Public
 * parameters: none
 */
router.post('/', createappliance)


/**
 * route: ./api/workouts/:id
 * method: delete
 * description: delete a workout by its ID
 * access: Public
 * parameters: id
 */
router.delete('/:id', deleteappliance);


/**
 * // PATCH (status update)
 * route: ./api/workouts/:id
 * method: patch
 * description: update a workout by its ID
 * access: Public
 * parameters: id
 */

router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const appliance = await appliance.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json(appliance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});



module.exports = router;