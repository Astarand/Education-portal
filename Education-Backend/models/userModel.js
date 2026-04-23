const db = require("../config/db");

exports.createUser = async (name, email, password, role, u_type, parent_id) => {
  const [res] = await db.execute(
    "INSERT INTO users (name, email, password, role, u_type, parent_id) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email, password, role, u_type, parent_id]
  );
  return res;
};

exports.findByEmail = async (email) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE email=?",
    [email]
  );
  return rows[0];
};

exports.verifyUser = async (email) => {
  await db.execute(
    "UPDATE users SET status=1, is_verified=1 WHERE email=?",
    [email]
  );
};

exports.updatePassword = async (email, password) => {
  await db.execute("UPDATE users SET password=? WHERE email=?", [
    password,
    email,
  ]);
};

exports.getMyUsers = async (parent_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE parent_id=?",
    [parent_id]
  );
  return rows;
};


// Admin: get users with filters
exports.getUsers = async (filters) => {
  let {
    page = 1,
    limit = 10,
    role,
    u_type,
    status,
    from_date,
    to_date,
    search
  } = filters;

  const offset = (page - 1) * limit;

  let where = "WHERE 1=1";
  let params = [];

  if (role) {
    where += " AND role=?";
    params.push(role);
  }

  if (u_type) {
    where += " AND u_type=?";
    params.push(u_type);
  }

  if (status !== undefined) {
    where += " AND status=?";
    params.push(status);
  }

  if (from_date) {
    where += " AND DATE(created_at) >= ?";
    params.push(from_date);
  }

  if (to_date) {
    where += " AND DATE(created_at) <= ?";
    params.push(to_date);
  }

  if (search) {
    where += " AND (name LIKE ? OR email LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  // 🔹 Data
  const [rows] = await db.execute(
    `SELECT id, name, email, role, u_type, status, created_at
     FROM users
     ${where}
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );

  // 🔹 Count
  const [count] = await db.execute(
    `SELECT COUNT(*) as total FROM users ${where}`,
    params
  );

  return {
    data: rows,
    total: count[0].total,
    page: Number(page),
    limit: Number(limit),
  };
};

// 🔹 Update status
exports.updateStatus = async (id, status) => {
  await db.execute(
    "UPDATE users SET status=? WHERE id=?",
    [status, id]
  );
};

// 🔹 Get single user
exports.getById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE id=?",
    [id]
  );
  return rows[0];
};

//Users export in excel
exports.getUsersForExport = async (filters) => {
  let { role, u_type, status, from_date, to_date, search } = filters;

  let where = "WHERE 1=1";
  let params = [];

  if (role) {
    where += " AND role=?";
    params.push(role);
  }

  if (u_type) {
    where += " AND u_type=?";
    params.push(u_type);
  }

  if (status !== undefined) {
    where += " AND status=?";
    params.push(status);
  }

  if (from_date) {
    where += " AND DATE(created_at) >= ?";
    params.push(from_date);
  }

  if (to_date) {
    where += " AND DATE(created_at) <= ?";
    params.push(to_date);
  }

  if (search) {
    where += " AND (name LIKE ? OR email LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  const [rows] = await db.execute(
    `SELECT id, name, email, role, u_type, status, created_at
     FROM users
     ${where}
     ORDER BY id DESC`,
    params
  );

  return rows;
};