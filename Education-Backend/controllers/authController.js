const userModel = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken } = require("../config/jwt");
const sendEmail = require("../utils/sendEmail");
const { generateResetToken } = require("../utils/token");
const { getUserType } = require("../utils/roleMap");
const { welcomeEmailTemplate } = require("../utils/emailTemplate/regEmailTem");
const { resetPasswordTemplate } = require("../utils/emailTemplate/resetEmailTem");
const { frontendUrl } = require("../config/app");


// REGISTER + SEND VERIFY EMAIL
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check existing user
    const existingUser = await userModel.findByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        msg: "Email already exists",
      });
    }

    // Hash password
    const hashed = await hashPassword(password);
    const userRole = role || "student";
    const u_type = getUserType(userRole);
    const parent_id = req.user ? req.user.id : null;

    // Default status = 0 (not verified)
    await userModel.createUser(
      name,
      email,
      hashed,
      userRole,
      u_type,
      parent_id
    );

    // Generate verification token (NO expiry)
    const token = generateToken({ email });

    // Verification link
    const verifyLink = `${frontendUrl}/verify-email/${token}`;

    // Send email
    const html = welcomeEmailTemplate(name, verifyLink);
    await sendEmail(email, "Verify your email - MEPSC LMS", html);

    res.status(201).json({
      success: true,
      msg: "Registered successfully. Please verify your email.",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
};


// VERIFY EMAIL (CLICK LINK)
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    // Decode token
    const decoded = verifyToken(token);

    if (!decoded.email) {
      return res.status(400).json({
        success: false,
        msg: "Invalid token",
      });
    }

    // Update user status
    await userModel.verifyUser(decoded.email);

    // redirect to frontend success page
    return res.redirect(`${frontendUrl}/login?verified=1`);

    // OR JSON response:
    /*
    res.json({
      success: true,
      msg: "Email verified successfully",
    });
    */

  } catch (err) {
    console.error(err);
    res.status(400).json({
      success: false,
      msg: "Invalid or broken link",
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await userModel.findByEmail(email);

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    // Check password
    const match = await comparePassword(password, user.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        msg: "Invalid credentials",
      });
    }

    // Check status (IMPORTANT)
    if (user.status !== 1) {
      return res.status(403).json({
        success: false,
        msg: "Account not verified or inactive",
      });
    }

    // Generate token
    const token = generateToken(user);

    // Remove password before sending user
    delete user.password;

    res.json({
      success: true,
      token,
      user,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await userModel.findByEmail(email);

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "Email not registered",
      });
    }

    const token = generateResetToken(email);

    // Use template
    const html = resetPasswordTemplate(user.name, token);

    await sendEmail(email, "Reset Password - MEPSC LMS", html);

    res.json({
      success: true,
      msg: "Reset link sent to email",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
};

exports.resetPassword = async (req, res) => {
  const { token, password } = req.body;

  const decoded = require("jsonwebtoken").verify(
    token,
    process.env.JWT_SECRET
  );

  const hashed = await hashPassword(password);

  await userModel.updatePassword(decoded.email, hashed);

  res.json({
      success: true,
      msg: "Password updated",
    });
};

exports.myUsers = async (req, res) => {
  const users = await userModel.getMyUsers(req.user.id);
  res.json(users);
};