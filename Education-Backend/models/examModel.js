const db = require("../config/db");

// Create Exam
exports.createExam = async (data) => {
  const { title, subject_id, type, duration, total_marks, passing_marks } = data;

  const [res] = await db.execute(
    `INSERT INTO exams (title, subject_id, type, duration, total_marks, passing_marks)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, subject_id, type, duration, total_marks, passing_marks]
  );

  return res;
};

// Get Exams
exports.getExams = async () => {
  const [rows] = await db.execute("SELECT * FROM exams");
  return rows;
};