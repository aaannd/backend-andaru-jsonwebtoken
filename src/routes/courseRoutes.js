// src/routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const courseController = require("../controllers/courseController");

// contoh: GET /api/course?topic=js&sortBy=title&search=backend
router.get("/course", verifyToken, courseController.getCourses);

module.exports = router;
