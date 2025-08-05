const router = require("express").Router()
const authController = require("./auth.controller");


router.post("/register", authController.register);
router.post("/verify", authController.otpVerify);
router.post("/login", authController.login);

module.exports = router;