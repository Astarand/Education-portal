const questionModel = require("../models/questionModel");
const answerModel = require("../models/answerModel");

// Add Question + Answers
exports.addQuestion = async (req, res) => {
  const { subject_id, question, type, answers } = req.body;

  const q = await questionModel.addQuestion(subject_id, question, type);

  for (let ans of answers) {
    await answerModel.addAnswer(q.insertId, ans.text, ans.is_correct);
  }

  res.json({ msg: "Question added" });
};

// Get Questions with Answers
exports.getQuestions = async (req, res) => {
  const { subject_id } = req.params;

  const questions = await questionModel.getQuestions(subject_id);

  for (let q of questions) {
    q.answers = await answerModel.getAnswers(q.id);
  }

  res.json(questions);
};