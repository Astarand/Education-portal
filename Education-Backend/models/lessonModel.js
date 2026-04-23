const db = require("../config/db");

// Add Lesson
exports.addLesson = async (course_id, title, video_url) => {
  const [result] = await db.execute(
    "INSERT INTO lessons (course_id, title, video_url) VALUES (?, ?, ?)",
    [course_id, title, video_url]
  );
  return result;
};

// Get Lessons by Course
exports.getLessonsByCourse = async (course_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM lessons WHERE course_id = ?",
    [course_id]
  );
  return rows;
};

// Delete Lesson
exports.deleteLesson = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM lessons WHERE id = ?",
    [id]
  );
  return result;
};