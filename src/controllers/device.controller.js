const deviceService = require("../services/device.service");
const db = require("../models");

const createDevice = async (req, res) => {
  try {
    console.log(req.body); // debug

    const device = await deviceService.createDevice(req.body);

    res.status(201).json({
      message: "Device created successfully",
      data: device,
    });
  } catch (error) {
    
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


const getDevices = async (req, res) => {
  try {

    const devices = await deviceService.getDevices();

    res.json({
      data: devices,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


const updateDevice = async (req, res) => {
  try {
    console.log(req.body);

    const device = await deviceService.updateDevice(
      req.params.id,
      req.body
    );

    res.json({
      message: "Device updated successfully",
      data: device,
    });

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: error.message,
    });

  }
};


const getDeviceByUserId = async (req, res) => {

    try {

      console.log('user idd', req.user.id);
      const userId =
        req.user.id;

      const devices =
        await db.Device.findAll({

          where: {
            userId
          },

        });
        console.log("device",devices)

      res.json({

        message:
          "My devices fetched",

        data: devices,

      });

    } catch (error) {
       console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }
  }


  const deleteDevice = async (req, res) => {
  try {
    const device = await deviceService.deleteDevice(req.params.id);
    res.json(device);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};



module.exports = {
  createDevice,
  getDevices,
  updateDevice,
  getDeviceByUserId,
 deleteDevice
};