const router = require("express").Router();
const ctrl = require("../controllers/lessonController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Add lesson (Instructor/Admin only)
router.post("/", auth, role("instructor", "admin"), ctrl.addLesson);

// Get lessons by course
router.get("/:course_id", ctrl.getLessons);

// Delete lesson
router.delete("/:id", auth, role("admin", "instructor"), ctrl.deleteLesson);

module.exports = router;