const express = require("express");
const router = express.Router();
const dataRoutes = require("./data.routes");

const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const deviceRoutes = require("./device.routes");
const dashboardRoutes = require("./dashboard.routes");
const permissionRoutes = require("./permission.routes");
const reportRoutes =
  require("./report.routes");



const testRoutes = require("./test.routes");

router.use(testRoutes);
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/data", dataRoutes);

router.use("/devices", deviceRoutes);

router.use("/permissions", permissionRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/reports", reportRoutes);
module.exports = router;