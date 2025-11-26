// src/controllers/uploadController.js
const path = require("path");
const multer = require("multer");

// konfigurasi storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const uploadImage = (req, res) => {
  // file sudah tersimpan di folder uploads
  if (!req.file) {
    return res.status(400).json({ message: "File tidak ditemukan" });
  }

  res.json({
    message: "Upload berhasil",
    filePath: "/uploads/${req.file.filename}",
  });
};

module.exports = { upload, uploadImage };
