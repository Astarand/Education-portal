const resultModel = require("../models/resultModel");
const { generateCertificate } = require("../utils/certificate");
const db = require("../config/db");

exports.submitResult = async (req, res) => {
  try {
    const { exam_id, score } = req.body;

    // Get exam details
    const [examRows] = await db.execute(
      "SELECT * FROM exams WHERE id=?",
      [exam_id]
    );

    if (examRows.length === 0) {
      return res.status(404).json({ message: "Exam not found" });
    }

    const exam = examRows[0];

    // Get student name from users table
    const [userRows] = await db.execute(
      "SELECT name FROM users WHERE id=?",
      [req.user.id]
    );

    if (userRows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const studentName = userRows[0].name;

    // Pass/Fail logic
    const status = score >= exam.passing_marks ? "pass" : "fail";

    // Generate certificate if pass
    let certPath = null;

    if (status === "pass") {
      certPath = generateCertificate(
        studentName,
        exam.title, 
		"uploads/img/logo.png",
		"uploads/img/signature.png"
      );
    }

    // Save result
    await resultModel.saveResult(
      req.user.id,
      exam_id,
      score,
      certPath,
      status
    );

    // Response
    res.json({
      status,
      certificate: certPath,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

