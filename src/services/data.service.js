const { SensorData, Sequelize } =
  require("../models");

const saveSensorData = async (data) => {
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





module.exports = {
  saveSensorData,
  getSensorData,
  getLatestData,
  getSensorAnalytics,

};
