const courseModel = require("../models/courseModel");

exports.createCourse = async (req, res) => {
  const { title, description } = req.body;

  const result = await courseModel.createCourse(
    title,
    description,
    req.user.id
  );

  res.json(result);
};

exports.getCourses = async (req, res) => {
  const courses = await courseModel.getCourses();
  res.json(courses);
};