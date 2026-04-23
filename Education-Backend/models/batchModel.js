const db = require("../config/db");

exports.create = async (data) => {
  const {
    name,
    course_id,
    tp_id,
    trainer_id,
    start_date,
    end_date,
    capacity,
  } = data;

  const [res] = await db.execute(
    `INSERT INTO batches 
    (name, course_id, tp_id, trainer_id, start_date, end_date, capacity)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, course_id, tp_id, trainer_id, start_date, end_date, capacity]
  );

  return res;
};

exports.getAll = async () => {
  const [rows] = await db.execute(`
    SELECT b.*, c.title AS course_name, u.name AS trainer_name
    FROM batches b
    LEFT JOIN courses c ON b.course_id = c.id
    LEFT JOIN users u ON b.trainer_id = u.id
  `);
  return rows;
};

exports.getById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM batches WHERE id=?",
    [id]
  );
  return rows[0];
};

exports.update = async (id, data) => {
  const {
    name,
    course_id,
    trainer_id,
    start_date,
    end_date,
    capacity,
    status,
  } = data;

  await db.execute(
    `UPDATE batches 
     SET name=?, course_id=?, trainer_id=?, start_date=?, end_date=?, capacity=?, status=?
     WHERE id=?`,
    [name, course_id, trainer_id, start_date, end_date, capacity, status, id]
  );
};

// 🔥 SAFE DELETE CHECK
exports.hasStudents = async (id) => {
  const [rows] = await db.execute(
    "SELECT COUNT(*) as count FROM batch_students WHERE batch_id=?",
    [id]
  );
  return rows[0].count > 0;
};

exports.delete = async (id) => {
  await db.execute("DELETE FROM batches WHERE id=?", [id]);
};