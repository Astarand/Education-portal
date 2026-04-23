const auditModel = require("../models/auditModel");

// 🔹 List logs
exports.list = async (req, res) => {
  try {
    const result = await auditModel.getLogs(req.query);

    res.json({
      success: true,
      ...result,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// 🔹 View single log
exports.view = async (req, res) => {
  try {
    const log = await auditModel.getById(req.params.id);

    if (!log) {
      return res.status(404).json({ msg: "Log not found" });
    }

    // 🔥 Parse JSON safely
    log.old_data = log.old_data ? JSON.parse(log.old_data) : null;
    log.new_data = log.new_data ? JSON.parse(log.new_data) : null;

    res.json(log);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};