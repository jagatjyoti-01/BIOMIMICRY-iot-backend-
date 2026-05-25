const express =
  require("express");

const router =
  express.Router();

const authMiddleware =
  require(
    "../../middlewares/auth.middleware"
  );

const reportController =
  require(
    "../../controllers/report.controller"
  );

// ================= REPORT =================

router.get(

  "/sensor-report",

  authMiddleware,

  reportController.getSensorReport

);

module.exports = router;