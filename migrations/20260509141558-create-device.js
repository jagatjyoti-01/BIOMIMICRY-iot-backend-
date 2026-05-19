"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Devices", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      deviceId: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      deviceName: {
        type: Sequelize.STRING,
      },

      deviceSecret: {
        type: Sequelize.STRING,
      },

      status: {
        type: Sequelize.ENUM("online", "offline"),
        defaultValue: "offline",
      },

      isActive: {
  type: Sequelize.BOOLEAN,
  defaultValue: true,
},

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("Devices");
  },
};