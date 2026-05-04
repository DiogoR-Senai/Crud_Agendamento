const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/perfil/:uid", userController.getProfile);
router.patch("/perfil/:uid", userController.updateProfile);
router.delete("/perfil/:uid", userController.deleteProfile);

module.exports = router;
