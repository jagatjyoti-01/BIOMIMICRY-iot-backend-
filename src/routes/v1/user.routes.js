const express = require("express");
const router = express.Router();

const userController = require("../../controllers/user.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const roleMiddleware = require("../../middlewares/role.middleware");

// 🔥 Only superadmin can create admin
router.post(
  "/create-user",
  authMiddleware,
  roleMiddleware("superadmin"),
  userController.createUser
  
);

router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware("superadmin"),
  userController.updateUser
);


router.get(
  "/",
  authMiddleware,
  roleMiddleware("superadmin"),
  userController.getUsers
);


router.patch(
  "/:id/access",
  authMiddleware,
  roleMiddleware("superadmin"),
  userController.updateUserAccess
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("superadmin"),
  userController.deleteUser
);

module.exports = router;