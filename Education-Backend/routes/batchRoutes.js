const router = require("express").Router();
const ctrl = require("../controllers/batchController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, role("tp"), ctrl.create);
router.get("/", auth, ctrl.list);
router.get("/:id", auth, ctrl.view);
router.put("/:id", auth, role("tp"), ctrl.update);
router.delete("/:id", auth, role("tp"), ctrl.delete);

module.exports = router;