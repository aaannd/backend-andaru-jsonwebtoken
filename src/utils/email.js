// src/utils/email.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendVerificationEmail(email, token) {
  const verifyUrl =
    "${process.env.BASE_URL}/api/auth/verify-email?token=${token}";

  await transporter.sendMail({
    from: '"EduCourse" <${process.env.SMTP_USER}>',
    to: email,
    subject: "Verify your email",
    html: `
      <h1>Verify Email</h1>
      <p>Click link berikut untuk verifikasi email kamu:</p>
      <a href="${verifyUrl}">${verifyUrl}</a>
    `,
  });
}

module.exports = { sendVerificationEmail };
