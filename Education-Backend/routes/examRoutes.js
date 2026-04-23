const router = require("express").Router();
const ctrl = require("../controllers/examController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.createExam);
router.get("/", ctrl.getExams);

module.exports = router;