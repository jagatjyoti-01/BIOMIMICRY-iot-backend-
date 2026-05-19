const permissionService = require("../services/permission.service");

const getPermissions = async (req, res) => {
  try {
    const permissions = await permissionService.getPermissions();

    res.json({
      data: permissions,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getPermissions,
};