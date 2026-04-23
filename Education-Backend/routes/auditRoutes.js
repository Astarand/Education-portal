const router = require("express").Router();
const ctrl = require("../controllers/auditController");
const auth = require("../middleware/authMiddleware");

// Only admin/superadmin ideally
router.get("/", auth, ctrl.list);
router.get("/:id", auth, ctrl.view);

module.exports = router;