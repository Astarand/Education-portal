const router = require("express").Router();
const ctrl = require("../controllers/resultController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.submitResult);

module.exports = router;