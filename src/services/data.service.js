
const XLSX = require("xlsx");
const db = require("../models");




const { SensorData, Sequelize } =
  require("../models");

const saveSensorData = async (data) => {

  if (data.cumulativePower !== undefined) {
    data.flow = data.cumulativePower;
  }

  console.log("data is", data);

  return await SensorData.create(data);
};

const getSensorData = async () => {
  return await SensorData.findAll({
    order: [["createdAt", "DESC"]],
  });
};
const getLatestData = async () => {
  return await SensorData.findOne({
    order: [["createdAt", "DESC"]],
  });
};

const getSensorAnalytics =
  async () => {

    return await SensorData.findAll({

      attributes: [

        // DATE
        [
          Sequelize.fn(
            "DATE",
            Sequelize.col("createdAt")
          ),
          "date",
        ],

        // TOTAL FLOW
        [
          Sequelize.fn(
            "SUM",
            Sequelize.col("flow")
          ),
          "flow",
        ],

        // TOTAL VOLUME
        [
          Sequelize.fn(
            "SUM",
            Sequelize.col("volume")
          ),
          "volume",
        ],

      ],

      group: [
        Sequelize.fn(
          "DATE",
          Sequelize.col("createdAt")
        ),
      ],

      order: [
        [
          Sequelize.fn(
            "DATE",
            Sequelize.col("createdAt")
          ),
          "ASC",
        ],
      ]

    });

  };


const getSensorDataByDeviceId = async (deviceId) => {
  return await SensorData.findAll({
    where: {
      deviceId,
    },
    order: [["createdAt", "DESC"],],
    limit: 50,

  });

};





const importExcel = async (file) => {

  const workbook = XLSX.read(file.buffer, {
    type: "buffer"
  });

  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  const rows = XLSX.utils.sheet_to_json(sheet);

  const insertData = [];
  const errors = [];

  rows.forEach((row, index) => {

    if (!row.deviceId) {

      errors.push({
        row: index + 2,
        error: "Device ID missing"
      });

      return;
    }

    if (!row.timestamp) {

      errors.push({
        row: index + 2,
        error: "Timestamp missing"
      });

      return;
    }

   insertData.push({

    deviceId: String(row.deviceId),
     flow: Number(row["CumulativePower(kWh)"]) || null,

    volume: Number(row["Volume(kL)"]) || null,

    cumulativeVolume: Number(row["CumulativeVolume(kL)"]) || null,

    powerConsumption: Number(row["PowerConsumption(kWh)"]) || null,

    // Only if you add it to the model
    // cumulativePower: Number(row["CumulativePower(kWh)"]) || null,

    ph: Number(row["pH"]) || null,

    cod: Number(row["COD"]) || null,

    bod: Number(row["BOD"]) || null,

    turbidity: Number(row["Turbidity"]) || null,

    timestamp: parseExcelDate(row.timestamp),

    

});

  });

  if (insertData.length) {

    await SensorData.bulkCreate(insertData);

  }

  return {

    success: true,

    inserted: insertData.length,

    failed: errors.length,

    errors

  };

};

function parseExcelDate(value) {

  if (typeof value === "number") {

    return new Date((value - 25569) * 86400 * 1000);

  }

  return new Date(value);

}


module.exports = {
  saveSensorData,
  getSensorData,
  getLatestData,
  getSensorAnalytics,
  getSensorDataByDeviceId,
  importExcel,
};
