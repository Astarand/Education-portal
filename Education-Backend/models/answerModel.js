const db = require("../config/db");

// Add Answer
exports.addAnswer = async (question_id, answer, is_correct) => {
  const [res] = await db.execute(
    "INSERT INTO answers (question_id, answer, is_correct) VALUES (?, ?, ?)",
    [question_id, answer, is_correct]
  );
  return res;
};

// Get Answers
exports.getAnswers = async (question_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM answers WHERE question_id=?",
    [question_id]
  );
  return rows;
};