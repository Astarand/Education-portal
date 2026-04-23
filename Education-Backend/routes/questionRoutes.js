const router = require("express").Router();
const ctrl = require("../controllers/questionController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.addQuestion);
router.get("/:subject_id", ctrl.getQuestions);

module.exports = router;