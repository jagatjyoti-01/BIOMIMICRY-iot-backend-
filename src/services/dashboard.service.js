const db = require("../models");

const getDashboardStats = async () => {

  console.log("Dashboard API called");

  // TOTAL USERS
  const totalUsers =
    await db.User.count();

  // TOTAL DEVICES
  const totalDevices =
    await db.Device.count();

  // GET ALL DEVICES
const devices =
  await db.Device.findAll();

let onlineDevices = 0;

let offlineDevices = 0;

// LOOP DEVICES
for (const device of devices) {

  // GET LATEST SENSOR DATA
  const latestData =
    await db.SensorData.findOne({

      where: {
        deviceId:
          device.deviceId,
      },

      order: [
        [
          "createdAt",
          "DESC",
        ],
      ],

    });

  // DEFAULT OFFLINE
  let status =
    "offline";

  if (
    latestData &&
    latestData.createdAt
  ) {

    const currentTime =
      new Date();

    const lastDataTime =
      new Date(
        latestData.createdAt
      );

    const diffSeconds =
      (
        currentTime -
        lastDataTime
      ) / 1000;

    // IF DATA RECEIVED WITHIN 10 SEC
    if (
      diffSeconds <= 10
    ) {

      status =
        "online";

    }

  }

  // COUNT
  if (
    status === "online"
  ) {

    onlineDevices++;

  } else {

    offlineDevices++;

  }

}

  // ACTIVE DEVICES
  const activeDevices =
    await db.Device.count({
      where: {
        isActive: true,
      },
    });

  return {

    totalUsers,

    totalDevices,

    onlineDevices,

    offlineDevices,

    activeDevices,

  };

};



const getUserDashboardStats =
  async (userId) => {

    // TOTAL DEVICES
    const totalDevices =
      await db.Device.count({

        where: {
          userId,
        },

      });

    // ACTIVE DEVICES
    const activeDevices =
      await db.Device.count({

        where: {

          userId,

          isActive: true,

        },

      });

   // GET USER DEVICES
const devices =
  await db.Device.findAll({

    where: {
      userId,
    },

  });

// ================= ONLINE OFFLINE =================

let onlineDevices = 0;

let offlineDevices = 0;

for (const device of devices) {

  // GET LATEST SENSOR DATA
  const latestData =
    await db.SensorData.findOne({

      where: {
        deviceId:
          device.deviceId,
      },

      order: [
        [
          "createdAt",
          "DESC",
        ],
      ],

    });

  // DEFAULT OFFLINE
  let status =
    "offline";

  if (
    latestData &&
    latestData.createdAt
  ) {

    const currentTime =
      new Date();

    const lastDataTime =
      new Date(
        latestData.createdAt
      );

    const diffSeconds =
      (
        currentTime -
        lastDataTime
      ) / 1000;

    // IF DATA RECEIVED WITHIN 10 SEC
    if (
      diffSeconds <= 10
    ) {

      status =
        "online";

    }

  }

  if (
    status === "online"
  ) {

    onlineDevices++;

  } else {

    offlineDevices++;

  }

}

    return {

      totalDevices,

      activeDevices,

      onlineDevices,

      offlineDevices,

    };

};


module.exports = {
  getDashboardStats,
  getUserDashboardStats,
};