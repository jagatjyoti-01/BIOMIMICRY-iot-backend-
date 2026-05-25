const express = require("express");

const router = express.Router();
const authMiddleware = require("../../middlewares/auth.middleware"
);

const dashboardController = require(
  "../../controllers/dashboard.controller"
);

router.get(
  "/stats",
  dashboardController.getDashboardStats
);


router.get(

  "/user-stats",

  authMiddleware,

  dashboardController.getUserDashboardStats

);

module.exports = router;