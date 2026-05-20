const axios = require("axios");

// ================= DEVICE IDS =================

const deviceIds = [

  "IND-OD-7777",

  "IND-OD-77877",

];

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

    // RANDOM FLOW
    const flow =
      (
        Math.random() * 10
      ).toFixed(2);

    // RANDOM VOLUME
    const volume =
      (
        Math.random() * 500
      ).toFixed(2);

    // PAYLOAD
    const payload = {

      deviceId:
        randomDevice,

      flow,

      volume,

      timestamp:
        new Date(),

    };

    // API CALL
    const response =
      await axios.post(

        "https://api.bioindication.in/api/v1/data",

        payload
      );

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

}, 1000);