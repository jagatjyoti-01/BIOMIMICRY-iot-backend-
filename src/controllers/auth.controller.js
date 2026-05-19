const authService = require("../services/auth.service");

const register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.login(
      req.body.email,
      req.body.password
    );
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await authService.getProfile(
      req.user.id
    );

    res.json({
      data: user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await authService.updateProfile(
      req.user.id,
      req.body
    );

    res.json({
      message: "Profile updated successfully",
      data: user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = { register, login,getProfile,updateProfile };