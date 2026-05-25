const { Op } =
  require("sequelize");

const db =
  require("../models");

// ================= GET REPORT =================

const getSensorReport =
  async (

    deviceId,

    fromDate,

    toDate

  ) => {

    return await db.SensorData.findAll({

      where: {

        deviceId,

        createdAt: {

          [Op.between]: [

            new Date(
              `${fromDate} 00:00:00`
            ),

            new Date(
              `${toDate} 23:59:59`
            ),

          ],

        },

      },

      order: [

        ["createdAt", "DESC"],

      ],

    });

};

module.exports = {

  getSensorReport,

};