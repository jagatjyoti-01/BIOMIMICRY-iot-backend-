module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("superadmin", "admin", "user"),
      defaultValue: "user",
    },

    permissions: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
  });

  User.associate = (models) => {

  User.hasMany(models.Device, {
    foreignKey: "userId",
    as: "devices",
  });

};

  return User;
};