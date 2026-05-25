"use strict";

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.addColumn(

      "SensorData",

      "cumulativeVolume",

      {
        type:
          Sequelize.FLOAT,
      }

    );

    await queryInterface.addColumn(

      "SensorData",

      "ph",

      {
        type:
          Sequelize.FLOAT,
      }

    );

    await queryInterface.addColumn(

      "SensorData",

      "cod",

      {
        type:
          Sequelize.FLOAT,
      }

    );

    await queryInterface.addColumn(

      "SensorData",

      "bod",

      {
        type:
          Sequelize.FLOAT,
      }

    );

    await queryInterface.addColumn(

      "SensorData",

      "turbidity",

      {
        type:
          Sequelize.FLOAT,
      }

    );

    await queryInterface.addColumn(

      "SensorData",

      "powerConsumption",

      {
        type:
          Sequelize.FLOAT,
      }

    );

  },

  async down(queryInterface) {

    await queryInterface.removeColumn(
      "SensorData",
      "cumulativeVolume"
    );

    await queryInterface.removeColumn(
      "SensorData",
      "ph"
    );

    await queryInterface.removeColumn(
      "SensorData",
      "cod"
    );

    await queryInterface.removeColumn(
      "SensorData",
      "bod"
    );

    await queryInterface.removeColumn(
      "SensorData",
      "turbidity"
    );

    await queryInterface.removeColumn(
      "SensorData",
      "powerConsumption"
    );

  },

};