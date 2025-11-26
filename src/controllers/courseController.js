// src/controllers/courseController.js
const db = require("../config/db");

const getCourses = async (req, res) => {
  try {
    const { topic, sortBy, search } = req.query;

    let sql = "SELECT * FROM courses WHERE 1=1";
    const params = [];

    // Filter (WHERE)
    if (topic) {
      sql += " AND topic = ?";
      params.push(topic);
    }

    // Search (LIKE)
    if (search) {
      sql += " AND title LIKE ?";
      params.push("%${search}%");
    }

    // Sort (ORDER BY)
    if (sortBy) {
      const allowed = ["title", "created_at"]; // batasi agar aman
      if (allowed.includes(sortBy)) {
        sql += ` ORDER BY ${sortBy} ASC`;
      }
    }

    const [rows] = await db.execute(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

module.exports = { getCourses };
