const db = require("../config/db");

// Add Question
exports.addQuestion = async (subject_id, question, type) => {
  const [res] = await db.execute(
    "INSERT INTO questions (subject_id, question, type) VALUES (?, ?, ?)",
    [subject_id, question, type]
  );
  return res;
};

// Get Questions
exports.getQuestions = async (subject_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM questions WHERE subject_id=?",
    [subject_id]
  );
  return rows;
};

// Delete
exports.deleteQuestion = async (id) => {
  await db.execute("DELETE FROM questions WHERE id=?", [id]);
};