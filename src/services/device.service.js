
const { v4: uuidv4 } = require("uuid");
const db = require("../models");


const createDevice = async (data) => {

  console.log('crete device',data)
  const deviceSecret = uuidv4();

  return await db.Device.create({
    deviceId: data.deviceId,
    deviceName: data.deviceName,
    userId: data.userId,
    location: data.location,
    deviceSecret,
  });
};

const getDevices = async () => {

  return await db.Device.findAll({

    include: [
      {
        model: db.User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    ],

  });

};

const updateDevice = async (id, data) => {

  console.log(data)

  const device = await db.Device.findByPk(id);

  //console.log('device',device)

  if (!device) {
    throw new Error("Device not found");
  }

  // update fields manually
  device.deviceId = data.deviceId;

  device.deviceName = data.deviceName;

  device.userId = data.userId;

  device.status = data.status;

  device.location = data.location;
  device.isActive = data.isActive;

  // IMPORTANT
  await device.save();

  return device;
};

const deleteDevice = async (id) => {
  const device = await db.Device.findByPk(id);

  if (!device) {
    throw new Error("Device not found");
  }

  await device.destroy();

  return { message: "Device deleted successfully" };
};


module.exports = {
  createDevice,
  getDevices,
  updateDevice,
  deleteDevice,
};