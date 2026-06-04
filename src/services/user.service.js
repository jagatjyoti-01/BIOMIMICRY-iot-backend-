const bcrypt = require("bcrypt");
const { User } = require("../models");

const createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
   
  });
};

const updateUser = async (id, data) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  // update fields
  if (data.name) user.name = data.name;

  if (data.email) user.email = data.email;

  if (data.role) user.role = data.role;

  if (data.permissions) {
    user.permissions = data.permissions;
  }

  // password hashing
  if (data.password) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    user.password = hashedPassword;
  }

  await user.save();

  return user;
};

const getUsers = async () => {
  return await User.findAll({
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]],
  });
};

const updateUserAccess = async (id, data) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  // update role
  if (data.role) {
    user.role = data.role;
  }

  // update permissions
  if (data.permissions) {
    user.permissions = data.permissions;
  }

  await user.save();

  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  await user.destroy();

  return { message: "User deleted successfully" };
};




module.exports = {
  createUser,
  updateUser,
  getUsers,
  updateUserAccess,
  deleteUser,
};