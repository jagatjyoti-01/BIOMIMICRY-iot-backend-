module.exports = (db) => {

  // Device -> User
  db.Device.belongsTo(db.User, {
    foreignKey: "userId",
    as: "user",
  });

  // User -> Devices
  db.User.hasMany(db.Device, {
    foreignKey: "userId",
    as: "devices",
  });

};