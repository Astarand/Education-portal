const db = require("../config/db");

exports.createCourse = async (title, description, instructor_id) => {
  const [result] = await db.execute(
    "INSERT INTO courses (title,description,instructor_id) VALUES (?,?,?)",
    [title, description, instructor_id]
  );
  return result;
};

exports.getCourses = async () => {
  const [rows] = await db.execute("SELECT * FROM courses");
  return rows;
};