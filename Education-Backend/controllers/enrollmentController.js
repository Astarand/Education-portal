const enrollmentModel = require("../models/enrollmentModel");

exports.enroll = async (req, res) => {
  const result = await enrollmentModel.enroll(
    req.user.id,
    req.body.course_id
  );

  res.json(result);
};