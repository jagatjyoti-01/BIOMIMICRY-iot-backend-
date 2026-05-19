"use strict";

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.addColumn(
      "Devices",
      "location",
      {
        type: Sequelize.STRING,
        allowNull: true,
      }
    );

  },

  async down(queryInterface) {

    await queryInterface.removeColumn(
      "Devices",
      "location"
    );

  },

};