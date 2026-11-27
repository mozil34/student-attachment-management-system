import crypto from "crypto"
import { randomBytes, createHash } from "crypto";
import { promisify } from "util";
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import { pool } from "../db.js";
import { authenticate } from "../middleware/auth.js";
const router = Router();
router.post(
  "/register",
  [
    body("full_name").trim().isLength({ min: 2, max: 120 }),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 8 }),
    body("student_number").optional({ values: "falsy" }).trim(),
    body("course").optional({ values: "falsy" }).trim(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty())
        return res
          .status(400)
          .json({
            message:
              "Please provide a valid name, email and password of at least 8 characters.",
            errors: errors.array(),
          });
      const { full_name, email, password, phone, student_number, course } =
        req.body;
      const hash = await bcrypt.hash(password, 12);
      const [result] = await pool.execute(
        "INSERT INTO users (full_name,email,password_hash,role,phone,student_number,course) VALUES (?,?,?,?,?,?,?)",
        [
          full_name,
          email,
          hash,
          "student",
          phone || null,
          student_number || null,
          course || null,
        ],
      );
      res
        .status(201)
        .json({
          message: "Account created. You can now log in.",
          id: result.insertId,
        });
    } catch (e) {
      if (e.code === "ER_DUP_ENTRY")
        return res
          .status(409)
          .json({ message: "Email or student number already exists." });
      next(e);
    }
  },
);
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    const [rows] = await pool.execute(
      "SELECT id,full_name,email,password_hash,role,student_number,course FROM users WHERE email=?",
      [String(email).toLowerCase().trim()],
    );
    if (
      !rows.length ||
      !(await bcrypt.compare(password, rows[0].password_hash))
    )
      return res.status(401).json({ message: "Invalid email or password." });
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24)
      return res
        .status(500)
        .json({ message: "Set a strong JWT_SECRET in the backend .env file." });
    const user = rows[0];
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        full_name: user.full_name,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" },
    );
    delete user.password_hash;
    res.json({ token, user });
  } catch (e) {
    next(e);
  }
});


router.post("/forgot-password", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        message: "Please provide your registered email address.",
      });
    }

    const genericMessage =
      "If the account exists, password reset instructions will be provided.";

    const [users] = await pool.execute(
      "SELECT id, email FROM users WHERE email = ?",
      [email],
    );

    if (!users.length) {
      return res.json({ message: genericMessage });
    }

    const rawToken = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256")
      .update(rawToken)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await pool.execute(
      "DELETE FROM password_resets WHERE user_id = ?",
      [users[0].id],
    );

    await pool.execute(
      `INSERT INTO password_resets
       (user_id, token_hash, expires_at)
       VALUES (?, ?, ?)`,
      [users[0].id, tokenHash, expiresAt],
    );

    const response = { message: genericMessage };

    if (process.env.NODE_ENV !== "production") {
      response.resetUrl =
        `http://localhost:5173/reset-password?email=${encodeURIComponent(email)}` +
        `&token=${rawToken}`;
    }

    res.json(response);
  } catch (e) {
    next(e);
  }
});


router.post("/reset-password", async (req, res, next) => {
  let connection;

  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const token = String(req.body.token || "").trim();
    const password = req.body.password;

    if (
      !email ||
      !token ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: "Provide a valid reset link and a password of at least 8 characters.",
      });
    }

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT pr.id, pr.user_id
       FROM password_resets pr
       JOIN users u ON u.id = pr.user_id
       WHERE u.email = ?
         AND pr.token_hash = ?
         AND pr.used_at IS NULL
         AND pr.expires_at > NOW()
       LIMIT 1
       FOR UPDATE`,
      [email, tokenHash],
    );

    if (!rows.length) {
      await connection.rollback();
      return res.status(400).json({
        message: "This reset link is invalid or has expired. Please request another.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await connection.execute(
      "UPDATE users SET password_hash = ? WHERE id = ?",
      [passwordHash, rows[0].user_id],
    );

    await connection.execute(
      "UPDATE password_resets SET used_at = NOW() WHERE id = ?",
      [rows[0].id],
    );

    await connection.commit();

    res.json({
      message: "Password reset successful. You can now log in with your new password.",
    });
  } catch (e) {
    if (connection) await connection.rollback();
    next(e);
  } finally {
    if (connection) connection.release();
  }
});

router.get("/me", authenticate, async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id,full_name,email,role,phone,student_number,course FROM users WHERE id=?",
      [req.user.id],
    );
    if (!rows.length)
      return res.status(404).json({ message: "User not found." });
    res.json(rows[0]);
  } catch (e) {
    next(e);
  }
});
export default router;
