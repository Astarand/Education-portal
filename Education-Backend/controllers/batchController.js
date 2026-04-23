const batchModel = require("../models/batchModel");
const audit = require("../utils/auditLog");

// ✅ CREATE
exports.create = async (req, res) => {
  try {
    const data = {
      ...req.body,
      tp_id: req.user.id,
    };

    const result = await batchModel.create(data);

    // 🔥 AUDIT LOG
    await audit.log({
      user_id: req.user.id,
      parentId: req.user.parent_id,
      action: "CREATE",
      table_name: "batches",
      record_id: result.insertId,
      new_data: data,
      req,
    });

    res.json({
      msg: "Batch created",
      id: result.insertId,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ LIST (no audit needed usually)
exports.list = async (req, res) => {
  const data = await batchModel.getAll();
  res.json(data);
};

// ✅ VIEW (optional audit, usually skipped)
exports.view = async (req, res) => {
  const batch = await batchModel.getById(req.params.id);

  if (!batch) {
    return res.status(404).json({ msg: "Batch not found" });
  }

  res.json(batch);
};

// ✅ UPDATE
exports.update = async (req, res) => {
  try {
    const id = req.params.id;

    // 🔍 Get old data
    const oldData = await batchModel.getById(id);

    if (!oldData) {
      return res.status(404).json({ msg: "Batch not found" });
    }

    await batchModel.update(id, req.body);

    // 🔥 AUDIT LOG
    await audit.log({
      user_id: req.user.id,
      parentId: req.user.parent_id,
      action: "UPDATE",
      table_name: "batches",
      record_id: id,
      old_data: oldData,
      new_data: req.body,
      req,
    });

    res.json({ msg: "Batch updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ DELETE (SAFE DELETE + AUDIT)
exports.delete = async (req, res) => {
  try {
    const id = req.params.id;

    // 🔍 Check students
    const hasStudents = await batchModel.hasStudents(id);

    if (hasStudents) {
      return res.status(400).json({
        msg: "Cannot delete batch. Students are assigned.",
      });
    }

    // 🔍 Get old data before delete
    const oldData = await batchModel.getById(id);

    if (!oldData) {
      return res.status(404).json({ msg: "Batch not found" });
    }

    await batchModel.delete(id);

    // 🔥 AUDIT LOG
    await audit.log({
      user_id: req.user.id,
      parentId: req.user.parent_id,
      action: "DELETE",
      table_name: "batches",
      record_id: id,
      old_data: oldData,
      req,
    });

    res.json({ msg: "Batch deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};