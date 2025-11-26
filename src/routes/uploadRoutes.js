// src/routes/uploadRoutes.js
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const uploadController = require("../controllers/uploadController");

// sesuai tabel PDF: endpoint /upload method POST
// field form-data: "file"
router.post(
  "/upload",
  verifyToken, // hanya user login & punya token
  uploadController.upload.single("file"),
  uploadController.uploadImage
);

module.exports = router;
