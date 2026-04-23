const router = require("express").Router();
const ctrl = require("../controllers/stateCityController");

//  Get states
router.get("/states", ctrl.getStates);

// Get cities by state
router.get("/cities/:state_id", ctrl.getCities);

module.exports = router;