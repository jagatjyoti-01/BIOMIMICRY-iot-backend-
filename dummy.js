require("dotenv").config();
const axios = require("axios");

// ================= DEVICE IDS =================

const deviceIds = [

  "IND-OD-7777",

  "IND-OD-7755",

];

// ================= RANDOM NUMBER FUNCTION =================

const randomNumber = (
  min,
  max,
  decimal = 2
) => {

  return Number(
    (
      Math.random() *
      (max - min) +
      min
    ).toFixed(decimal)
  );

};

// ================= SEND RANDOM DATA =================

setInterval(async () => {

  try {

    // RANDOM DEVICE

    const randomDevice =

      deviceIds[
        Math.floor(
          Math.random() *
          deviceIds.length
        )
      ];

    // ================= SENSOR VALUES =================

    const cumulativePower =
      randomNumber(1, 10);

    const volume =
      randomNumber(50, 500);

    const cumulativeVolume =
      randomNumber(
        1000,
        5000
      );

    const ph =
      randomNumber(
        6.5,
        8.5
      );

    const cod =
      randomNumber(
        100,
        500
      );

    const bod =
      randomNumber(
        50,
        300
      );

    const turbidity =
      randomNumber(
        1,
        20
      );

    const powerConsumption =
      randomNumber(
        0.5,
        10
      );

    // ================= PAYLOAD =================

    const payload = {

      deviceId:
        randomDevice,

      cumulativePower,

      volume,

      cumulativeVolume,

      ph,

      cod,

      bod,

      turbidity,

      powerConsumption,

      timestamp:
        new Date(),

    };

    // ================= API CALL =================

   const response = await axios({
  method: "post",
  url: "http://localhost:5000/api/v1/data",
  headers: {
    "x-api-key": "gyfd5tyuouiuyftfyguh",
    "Content-Type": "application/json",
  },
  data: payload,
});
          
        
    

    console.log(
      "✅ Data Sent:",
      payload
    );

  } catch (error) {

    console.log(
      "❌ Error:",
      error.message
    );

  }

}, 60000);