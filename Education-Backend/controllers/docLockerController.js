const bcrypt = require("bcrypt");
const db = require("../config/db");

// Set / Change PIN
exports.setPin = async (req, res) => {
  try {
    const { pin } = req.body;

    if (!pin || pin.length !== 6) {
      return res.status(400).json({ msg: "PIN must be 6 digits" });
    }

    const hash = await bcrypt.hash(pin, 10);

    await db.execute(
      "UPDATE users SET pin_hash=? WHERE id=?",
      [hash, req.user.id]
    );

    res.json({ msg: "PIN saved successfully" });

  } catch (err) {
    res.status(500).json({ msg: "Error setting PIN" });
  }
};

//upload documents
exports.upload = async (req, res) => {
  const { category } = req.body;
  const file = req.file;

  const [result] = await db.execute(
    `INSERT INTO documents 
     (user_id, parent_id, file_name, file_path, category)
     VALUES (?, ?, ?, ?, ?)`,
    [
      req.user.id,
      req.user.parent_id,
      file.originalname,
      file.path,
      category
    ]
  );

  res.json({ msg: "Uploaded", id: result.insertId });
};

//ASSIGN PERMISSION (OWNER → ROLE)
exports.assignPermission = async (req, res) => {
  const { role, category, can_view, can_download } = req.body;

  await db.execute(
    `INSERT INTO document_permissions 
     (owner_id, role, category, can_view, can_download)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
     can_view=?, can_download=?`,
    [
      req.user.id,
      role,
      category,
      can_view,
      can_download,
      can_view,
      can_download
    ]
  );

  res.json({ msg: "Permission saved" });
};

//GET ACCESSIBLE DOCUMENTS
exports.getAccessibleDocs = async (req, res) => {
  const role = req.user.role;

  const [rows] = await db.execute(
    `SELECT d.* 
     FROM documents d
     JOIN document_permissions p 
       ON d.user_id = p.owner_id 
       AND d.category = p.category
     WHERE p.role=? AND p.can_view=1`,
    [role]
  );

  res.json(rows);
};

//VERIFY PIN BEFORE ACCESS
exports.verifyPin = async (req, res) => {
  const { pin } = req.body;

  const [user] = await db.execute(
    "SELECT pin_hash FROM users WHERE id=?",
    [req.user.id]
  );

  const match = await bcrypt.compare(pin, user[0].pin_hash);

  if (!match) {
    return res.status(403).json({ msg: "Invalid PIN" });
  }

  res.json({ msg: "PIN verified" });
};

//DOWNLOAD (AFTER PERMISSION CHECK)
exports.download = async (req, res) => {
  const docId = req.params.id;

  const [doc] = await db.execute(
    "SELECT * FROM documents WHERE id=?",
    [docId]
  );

  if (!doc.length) {
    return res.status(404).json({ msg: "Not found" });
  }

  const role = req.user.role;

  const [perm] = await db.execute(
    `SELECT * FROM document_permissions
     WHERE owner_id=? AND category=? AND role=? AND can_download=1`,
    [doc[0].user_id, doc[0].category, role]
  );

  if (!perm.length) {
    return res.status(403).json({ msg: "No permission" });
  }

  res.download(doc[0].file_path, doc[0].file_name);
};