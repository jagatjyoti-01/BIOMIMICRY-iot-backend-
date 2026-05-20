const express = require("express");
const cors = require("cors");

const v1Routes = require("./routes/v1");

const app = express();

app.use(express.json());
app.use(cors());

// app.use("/api", testRoutes);
app.use("/api/v1", v1Routes);

app.get("/", (req, res) => {
  res.send("IoT Backend Running 🚀");
});

module.exports = app;
