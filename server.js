// server.js
require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");

const authRoutes = require("./src/routes/authRoutes");
const courseRoutes = require("./src/routes/courseRoutes");
const uploadRoutes = require("./src/routes/uploadRoutes");

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/api/auth", authRoutes);
app.use("/api", courseRoutes);
app.use("/api", uploadRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:${PORT}");
});
