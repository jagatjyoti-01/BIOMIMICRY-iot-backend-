const dataService = require("../services/data.service");

const receiveData = async (req, res) => {
  try {

    console.log("header",req.headers)

    console.log("KEY:", process.env.IOT_API_KEY);

    console.log(
  "Received:",
  req.headers["x-api-key"]
);

console.log(
  "Expected:",
  process.env.IOT_API_KEY
);

     const apiKey =req.headers["x-api-key"];

     if (
      apiKey !==process.env.IOT_API_KEY
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid API Key",
      });
    }
    const savedData = await dataService.saveSensorData(req.body);

    res.status(201).json({
      message: "Data received successfullyyy",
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


const importSensorData = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an Excel file."
            });
        }

        const result = await dataService.importExcel(req.file);

        return res.json(result);

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


module.exports = {
  receiveData,
  getData,
  getLatestData,
  getSensorAnalytics,
  getSensorDataByDeviceId,
  importSensorData,
};