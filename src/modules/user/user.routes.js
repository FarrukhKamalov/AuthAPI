const isAuth = require("../../middlewares/isAuth.middleware");
const router = require("express").Router();
const userController = require("./user.controller");

router.get("/me", isAuth, userController.getMe)

module.exports  = router;