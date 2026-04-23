const router = require("express").Router();
const ctrl = require("../controllers/enrollmentController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.enroll);

module.exports = router;