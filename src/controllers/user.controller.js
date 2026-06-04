const userService = require("../services/user.service");

const createUser = async (req, res) => {
  try {
    const admin = await userService.createUser(req.body);

    res.status(201).json({
      message: "User created successfully",
      data: admin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await userService.updateUser(
      req.params.id,
      req.body
    );

    res.json({
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await userService.getUsers();

    res.json({
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const updateUserAccess = async (req, res) => {
  try {
    const user = await userService.updateUserAccess(
      req.params.id,
      req.body
    );

    res.json({
      message: "Access updated successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id);
    res.json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({  message: error.message });
  } 
};

module.exports = {
  createUser,
  updateUser,
   getUsers,
   updateUserAccess,
   deleteUser
};