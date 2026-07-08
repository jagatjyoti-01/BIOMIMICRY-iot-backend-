const express = require("express");
const router = express.Router();

const dataController = require("../../controllers/data.controller");
const upload = require("../../middlewares/upload");

router.post("/", dataController.receiveData);
router.get("/", dataController.getData);
router.get("/latest", dataController.getLatestData);

router.get(
  "/analytics",
  dataController.getSensorAnalytics
);

router.get(
  "/device/:deviceId",
  dataController.getSensorDataByDeviceId
);

router.post(
    "/import",
    upload.single("file"),
    dataController.importSensorData
);

module.exports = router;