"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("SensorData", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      deviceId: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      flow: {
        type: Sequelize.FLOAT,
      },

      volume: {
        type: Sequelize.FLOAT,
      },

      timestamp: {
        type: Sequelize.DATE,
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
    await queryInterface.dropTable("SensorData");
  },
};