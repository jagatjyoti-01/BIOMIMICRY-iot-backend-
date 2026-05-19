const express = require("express");
const router = express.Router();

const dataController = require("../../controllers/data.controller");

router.post("/", dataController.receiveData);
router.get("/", dataController.getData);
router.get("/latest", dataController.getLatestData);

router.get(
  "/analytics",
  dataController.getSensorAnalytics
);

module.exports = router;