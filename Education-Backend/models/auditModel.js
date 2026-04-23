const db = require("../config/db");

// 🔹 List with filters + pagination
exports.getLogs = async (filters) => {
  let {
    page = 1,
    limit = 10,
    user_id,
    action,
    table_name,
    from_date,
    to_date,
  } = filters;

  const offset = (page - 1) * limit;

  let where = "WHERE 1=1";
  let params = [];

  if (user_id) {
    where += " AND user_id=?";
    params.push(user_id);
  }

  if (action) {
    where += " AND action=?";
    params.push(action);
  }

  if (table_name) {
    where += " AND table_name=?";
    params.push(table_name);
  }

  if (from_date) {
    where += " AND DATE(created_at) >= ?";
    params.push(from_date);
  }

  if (to_date) {
    where += " AND DATE(created_at) <= ?";
    params.push(to_date);
  }

  // 🔹 Get data
  const [rows] = await db.execute(
    `SELECT * FROM audit_logs
     ${where}
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );

  // 🔹 Total count
  const [count] = await db.execute(
    `SELECT COUNT(*) as total FROM audit_logs ${where}`,
    params
  );

  return {
    data: rows,
    total: count[0].total,
    page: Number(page),
    limit: Number(limit),
  };
};

// 🔹 Get single log
exports.getById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM audit_logs WHERE id=?",
    [id]
  );
  return rows[0];
};