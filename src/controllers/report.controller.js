const reportService =
  require(
    "../services/report.service"
  );

// ================= GET SENSOR REPORT =================

const getSensorReport =
  async (req, res) => {
console.log("getSensorReport called with query:", req.query);
    try {

      const {

        deviceId,

        fromDate,

        toDate,

      } = req.query;

      // VALIDATION
      if (

        !deviceId ||

        !fromDate ||

        !toDate

      ) {

        return res.status(400).json({

          message:
            "deviceId, fromDate and toDate are required",

        });

      }

      const data =
        await reportService.getSensorReport(

          deviceId,

          fromDate,

          toDate

        );

      res.json({

        message:
          "Report fetched successfully",

        data,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

};

module.exports = {

  getSensorReport,

};