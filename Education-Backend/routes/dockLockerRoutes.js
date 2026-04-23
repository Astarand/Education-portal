const router = require("express").Router();
const ctrl = require("../controllers/docLockerController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const upload = require("../utils/upload");

router.post("/set-pin", auth, ctrl.setPin);
router.post("/upload", auth, upload.single("file"), ctrl.upload);
router.post("/permission", auth, ctrl.assignPermission);

router.get("/accessible", auth, ctrl.getAccessibleDocs);

router.post("/verify-pin", auth, ctrl.verifyPin);
router.get("/download/:id", auth, ctrl.download);

module.exports = router;