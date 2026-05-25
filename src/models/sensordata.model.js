module.exports = (
  sequelize,
  DataTypes
) => {

  const SensorData =
    sequelize.define(

      "SensorData",

      {

        deviceId: {

          type:
            DataTypes.STRING,

          allowNull: false,

        },

        flow: {

          type:
            DataTypes.FLOAT,

        },

        volume: {

          type:
            DataTypes.FLOAT,

        },

        cumulativeVolume: {

          type:
            DataTypes.FLOAT,

        },

        ph: {

          type:
            DataTypes.FLOAT,

        },

        cod: {

          type:
            DataTypes.FLOAT,

        },

        bod: {

          type:
            DataTypes.FLOAT,

        },

        turbidity: {

          type:
            DataTypes.FLOAT,

        },

        powerConsumption: {

          type:
            DataTypes.FLOAT,

        },

        timestamp: {

          type:
            DataTypes.DATE,

        },

      },

      {

        tableName:
          "SensorData",

      }

    );

  return SensorData;

};