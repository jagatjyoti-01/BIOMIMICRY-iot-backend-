const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");
const SensorDataModel = require("./sensordata.model");
const DeviceModel = require("./device.model");
const PermissionModel = require("./permission.model");


const db = {}; // ✅ DEFINE db FIRST

// Attach sequelize
db.sequelize = sequelize;
db.Sequelize = require("sequelize");


// Import models
const UserModel = require("./user.model");

// Initialize models
db.User = UserModel(sequelize, DataTypes);

db.SensorData = SensorDataModel(sequelize, DataTypes);

db.Device = DeviceModel(sequelize, DataTypes);

db.Permission = PermissionModel(sequelize, DataTypes);

// Initialize associations
require("./associations")(db);

// Export db
module.exports = db;