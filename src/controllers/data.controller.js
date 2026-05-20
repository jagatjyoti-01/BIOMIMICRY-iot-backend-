const dataService = require("../services/data.service");

const receiveData = async (req, res) => {
  try {
    const savedData = await dataService.saveSensorData(req.body);

    res.status(201).json({
      message: "Data received successfully",
      data: savedData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getData = async (req, res) => {
  try {
    const data = await dataService.getSensorData();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getLatestData = async (req, res) => {
  try {
    const data = await dataService.getLatestData();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getSensorAnalytics =
  async (req, res) => {

    try {

      const data =
        await dataService.getSensorAnalytics();

      res.json({
        message:
          "Sensor analytics fetched",
        data,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  };

  
const getSensorDataByDeviceId =
  async (req, res) => {

    try {

      const { deviceId } =
        req.params;

      const data =
        await dataService.getSensorDataByDeviceId(
          deviceId
        );

      res.json({

        message:
          "Device sensor data fetched",

        data,

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

};


module.exports = {
  receiveData,
  getData,
  getLatestData,
  getSensorAnalytics,
  getSensorDataByDeviceId
};