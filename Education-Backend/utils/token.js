const jwt = require("jsonwebtoken");

exports.generateResetToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "15m" });
};