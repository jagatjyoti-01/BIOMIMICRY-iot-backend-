module.exports = (sequelize, DataTypes) => {
  const SensorData = sequelize.define(
    "SensorData",
    {
      deviceId: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      flow: {
        type: DataTypes.FLOAT,
      },

      volume: {
        type: DataTypes.FLOAT,
      },

      timestamp: {
        type: DataTypes.DATE,
      },
    },
    {
      tableName: "SensorData",
    }
  );

  return SensorData;
};