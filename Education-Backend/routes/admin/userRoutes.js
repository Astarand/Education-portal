const router = require("express").Router();
const ctrl = require("../../controllers/admin/userController");
const auth = require("../../middleware/authMiddleware");

// 🔹 Only admin/superadmin ideally
router.get("/", auth, ctrl.list);
router.get("/:id", auth, ctrl.view);
router.put("/status/:id", auth, ctrl.changeStatus);
router.get("/export/excel", auth, ctrl.exportExcel);

module.exports = router;