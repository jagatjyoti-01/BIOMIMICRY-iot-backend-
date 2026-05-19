const db = require("../models");

const getDashboardStats = async () => {

  // TOTAL USERS
  const totalUsers =
    await db.User.count();

  // TOTAL DEVICES
  const totalDevices =
    await db.Device.count();

  // ONLINE DEVICES
  const onlineDevices =
    await db.Device.count({
      where: {
        status: "online",
      },
    });

  // OFFLINE DEVICES
  const offlineDevices =
    await db.Device.count({
      where: {
        status: "offline",
      },
    });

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

module.exports = {
  getDashboardStats,
};