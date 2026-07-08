const express = require("express");
const router = express.Router();

const deviceController = require("../../controllers/device.controller");

const authMiddleware = require("../../middlewares/auth.middleware");
const roleMiddleware = require("../../middlewares/role.middleware");



// Superadmin & admin can create device
router.post(
  "/",
  authMiddleware,
  roleMiddleware("superadmin", "admin"),
  deviceController.createDevice
);

router.get(
  "/",
  authMiddleware,
  deviceController.getDevices
);

router.patch(
  "/:id",
  authMiddleware,
  deviceController.updateDevice
);

router.get(
  "/my-devices",
  authMiddleware,
   deviceController.getDeviceByUserId
);

router.delete(
  "/:id",
  authMiddleware,
  deviceController.deleteDevice
);





module.exports = router;