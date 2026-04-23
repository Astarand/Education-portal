const lessonModel = require("../models/lessonModel");

// ➕ Add Lesson (Instructor/Admin)
exports.addLesson = async (req, res) => {
  try {
    const { course_id, title, video_url } = req.body;

    const result = await lessonModel.addLesson(
      course_id,
      title,
      video_url
    );

    res.json({
      msg: "Lesson added successfully",
      lesson_id: result.insertId,
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

// 📚 Get Lessons by Course
exports.getLessons = async (req, res) => {
  try {
    const { course_id } = req.params;

    const lessons = await lessonModel.getLessonsByCourse(course_id);

    res.json(lessons);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ❌ Delete Lesson
exports.deleteLesson = async (req, res) => {
  try {
    const { id } = req.params;

    await lessonModel.deleteLesson(id);

    res.json({ msg: "Lesson deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};