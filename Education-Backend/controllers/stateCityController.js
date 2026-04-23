const stateCityModel = require("../models/stateCityModel");

// ✅ States list
exports.getStates = async (req, res) => {
  try {
    const { country_id } = req.query;

    const states = await stateCityModel.getStates(country_id);

    res.json({
      success: true,
      data: states,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Cities by state
exports.getCities = async (req, res) => {
  try {
    const { state_id } = req.params;

    if (!state_id) {
      return res.status(400).json({
        success: false,
        msg: "state_id is required",
      });
    }

    const cities = await stateCityModel.getCitiesByState(state_id);

    res.json({
      success: true,
      data: cities,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};