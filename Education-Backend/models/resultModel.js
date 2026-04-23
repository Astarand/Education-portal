const db = require("../config/db");

// Save Result
exports.saveResult = async (user_id, exam_id, score, certPath, status) => {
  const [res] = await db.execute(
    "INSERT INTO results (user_id, exam_id, score, certificate_path, status) VALUES (?, ?, ?, ?, ?)",
    [user_id, exam_id, score, certPath, status]
  );
  return res;
};