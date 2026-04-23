const router = require("express").Router();
const ctrl = require("../controllers/courseController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, role("tc", "admin"), ctrl.createCourse);
router.get("/", ctrl.getCourses);

module.exports = router;