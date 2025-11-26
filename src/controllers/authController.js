// src/controllers/authController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/userModel");
const { sendVerificationEmail } = require("../utils/email");

const register = async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;

    if (!fullname || !username || !email || !password) {
      return res.status(400).json({ message: "Semua field wajib diisi" });
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    // enkripsi password (sesuai PDF: pakai bcrypt sebelum INSERT) :contentReference[oaicite:3]{index=3}
    const hashedPassword = await bcrypt.hash(password, 10);

    // token verifikasi random
    const verifyToken = crypto.randomBytes(32).toString("hex");

    const userId = await User.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      verifyToken,
    });

    // kirim email verifikasi
    await sendVerificationEmail(email, verifyToken);

    res.status(201).json({
      message: "Register berhasil, cek email untuk verifikasi",
      userId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

//

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findByEmail(email);
    if (!user) {
      // jika user tidak ditemukan – kirim status yang sesuai (404/401)
      return res.status(401).json({ message: "Email atau password salah" });
    }

    // bandingkan password input dengan password di DB (bcrypt.compare) :contentReference[oaicite:4]{index=4}
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    if (!user.is_verified) {
      return res.status(403).json({ message: "Email belum diverifikasi" });
    }

    // jika valid, buat token menggunakan jsonwebtoken (sesuai PDF) :contentReference[oaicite:5]{index=5}
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login berhasil",
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

//

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({ message: "Token tidak ditemukan" });
    }

    const user = await User.findByVerifyToken(token);
    if (!user) {
      // PDF: jika token tidak ditemukan -> Invalid Verification Token
      return res.status(400).json({ message: "Invalid Verification Token" });
    }

    await User.verifyEmail(user.id);

    res.json({ message: "Email Verified Successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

module.exports = { register, login, verifyEmail };
