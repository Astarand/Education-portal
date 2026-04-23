const db = require("../config/db");

exports.log = async ({
  user_id,
  parent_id = null,
  action,
  table_name,
  record_id,
  old_data = null,
  new_data = null,
  req = null
}) => {
  try {
    await db.execute(
      `INSERT INTO audit_logs 
      (user_id, parentId, action, table_name, record_id, old_data, new_data, ip_address, user_agent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        parent_id,
        action,
        table_name,
        record_id,
        old_data ? JSON.stringify(old_data) : null,
        new_data ? JSON.stringify(new_data) : null,
        req?.ip || null,
        req?.headers["user-agent"] || null
      ]
    );
  } catch (err) {
    console.error("Audit log error:", err);
  }
};