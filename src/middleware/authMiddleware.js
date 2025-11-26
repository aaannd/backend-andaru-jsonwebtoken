// src/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization; // misal: "Bearer <token>"

  if (!authHeader) {
    return res.status(401).json({ message: "Token tidak ditemukan" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // simpan data user di request
    next(); // lanjut ke controller
  } catch (err) {
    return res.status(401).json({ message: "Token tidak valid" });
  }
};

module.exports = { verifyToken };
