const examModel = require("../models/examModel");

exports.createExam = async (req, res) => {
  const result = await examModel.createExam(req.body);
  res.json(result);
};

exports.getExams = async (req, res) => {
  const exams = await examModel.getExams();
  res.json(exams);
};