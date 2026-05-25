module.exports = (
  sequelize,
  DataTypes
) => {

  const Device =
    sequelize.define(

      "Device",

      {

        deviceId: {
          type:
            DataTypes.STRING,

          allowNull: false,

          unique: true,
        },

        deviceName: {
          type:
            DataTypes.STRING,
        },

        deviceSecret: {
          type:
            DataTypes.STRING,
        },

        status: {
          type:
            DataTypes.ENUM(
              "online",
              "offline"
            ),

          defaultValue:
            "offline",
        },

        isActive: {
          type:
            DataTypes.BOOLEAN,

          defaultValue:
            true,
        },

        userId: {
          type:
            DataTypes.INTEGER,

          allowNull: false,
        },

        location: {
          type:
            DataTypes.STRING,
        },

      },

      {
        tableName:
          "Devices",
      }

    );

  // ASSOCIATION
  Device.associate =
    (models) => {

      Device.belongsTo(
        models.User,

        {

          foreignKey:
            "userId",

          as: "user",
        }

      );

    };

  return Device;

};