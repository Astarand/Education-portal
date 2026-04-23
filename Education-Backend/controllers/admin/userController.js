const ExcelJS = require("exceljs");
const userModel = require("../../models/userModel");
const audit = require("../../utils/auditLog");

// 🔹 List users
exports.list = async (req, res) => {
  try {
    const result = await userModel.getUsers(req.query);

    res.json({
      success: true,
      ...result
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// 🔹 View single user
exports.view = async (req, res) => {
  const user = await userModel.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ msg: "User not found" });
  }

  res.json(user);
};

// 🔹 Update status (0/1)
exports.changeStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;

    if (![0, 1].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const oldUser = await userModel.getById(id);

    if (!oldUser) {
      return res.status(404).json({ msg: "User not found" });
    }

    await userModel.updateStatus(id, status);

    // 🔥 Audit log
    await audit.log({
      user_id: req.user.id,
      parent_id: req.user.parent_id,
      action: "UPDATE",
      table_name: "users",
      record_id: id,
      old_data: { status: oldUser.status },
      new_data: { status },
      req
    });

    res.json({ msg: "Status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

//Users export in excel
exports.exportExcel = async (req, res) => {
  try {
    const users = await userModel.getUsersForExport(req.query);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Users");

    // Header
    sheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Name", key: "name", width: 25 },
      { header: "Email", key: "email", width: 30 },
      { header: "Role", key: "role", width: 15 },
      { header: "Type", key: "u_type", width: 10 },
      { header: "Status", key: "status", width: 10 },
      { header: "Created At", key: "created_at", width: 20 },
    ];

    // Rows
    users.forEach(u => {
      sheet.addRow({
        ...u,
        status: u.status === 1 ? "Active" : "Inactive",
      });
    });

    // Response
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=users.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Excel export failed" });
  }
};