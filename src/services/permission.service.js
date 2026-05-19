const { Permission } = require("../models");

const getPermissions = async () => {
  return await Permission.findAll({
    order: [["id", "ASC"]],
  });
};

module.exports = {
  getPermissions,
};