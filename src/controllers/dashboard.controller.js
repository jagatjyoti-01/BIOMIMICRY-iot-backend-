const dashboardService = require(
  "../services/dashboard.service"
);

const getDashboardStats = async (
  req,
  res
) => {

  try {

    const data =
      await dashboardService.getDashboardStats();

    res.json({
      message: "Dashboard data fetched",
      data,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  getDashboardStats,
};