const db = require("../config/db");

// ✅ Get all states (optional country filter)
exports.getStates = async (country_id) => {
  let query = "SELECT id, name FROM states";
  let params = [];

  if (country_id) {
    query += " WHERE country_id=?";
    params.push(country_id);
  }

  query += " ORDER BY name ASC";

  const [rows] = await db.execute(query, params);
  return rows;
};

// ✅ Get cities by state_id
exports.getCitiesByState = async (state_id) => {
  const [rows] = await db.execute(
    "SELECT id, name FROM cities WHERE state_id=? ORDER BY name ASC",
    [state_id]
  );

  return rows;
};