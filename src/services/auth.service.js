const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const register = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await User.create({
    ...data,
    password: hashedPassword,
  });
};

const login = async (email, password) => {
  const user = await User.findOne({ where: { email } });

  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw new Error("Invalid password");

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "secretKey",
    { expiresIn: "1d" }
  );

  return { user, token };
};

const getProfile = async (userId) => {
  return await User.findByPk(userId, {
    attributes: {
      exclude: ["password"],
    },
  });
};

const updateProfile = async (userId, data) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  // update name
  if (data.name) {
    user.name = data.name;
  }

  // update password
  if (data.password) {
    const bcrypt = require("bcrypt");

    user.password = await bcrypt.hash(
      data.password,
      10
    );
  }

  await user.save();

  return user;
};

module.exports = { register, login,getProfile,updateProfile };