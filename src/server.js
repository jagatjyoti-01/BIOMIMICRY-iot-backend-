require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/db.config");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");

    app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
  } catch (error) {
    console.error("❌ DB connection failed:", error);
  }
}

startServer();
