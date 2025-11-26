// src/models/userModel.js
const db = require("../config/db");

const User = {
  create: async ({ fullname, username, email, password, verifyToken }) => {
    const [result] = await db.execute(
      "INSERT INTO users (fullname, username, email, password, verify_token) VALUES (?, ?, ?, ?, ?)",
      [fullname, username, email, password, verifyToken]
    );
    return result.insertId;
  },

  findByEmail: async (email) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },

  findByVerifyToken: async (token) => {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE verify_token = ?",
      [token]
    );
    return rows[0];
  },

  verifyEmail: async (id) => {
    await db.execute(
      "UPDATE users SET is_verified = 1, verify_token = NULL WHERE id = ?",
      [id]
    );
  },
};

module.exports = User;
