const router = require("express").Router();
const auth = require("../controllers/authController");

router.post("/register", auth.register);
//email verification
router.get("/verify-email/:token", auth.verifyEmail);
router.post("/login", auth.login);
router.post("/forgot", auth.forgotPassword);
router.post("/reset", auth.resetPassword);

module.exports = router;