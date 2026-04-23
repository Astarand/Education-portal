const db = require("../config/db");

exports.enroll = async (user_id, course_id) => {
  const [result] = await db.execute(
    "INSERT INTO enrollments (user_id,course_id) VALUES (?,?)",
    [user_id, course_id]
  );
  return result;
};