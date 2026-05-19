const express = require("express");
const router = express.Router();

const permissionController = require("../../controllers/permission.controller");

const authMiddleware = require("../../middlewares/auth.middleware");
const roleMiddleware = require("../../middlewares/role.middleware");

router.get(
  "/",
  authMiddleware,
  roleMiddleware("superadmin"),
  permissionController.getPermissions
);

module.exports = router;