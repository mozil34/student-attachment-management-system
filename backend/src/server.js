import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db.js";
import authRoutes from "./routes/auth.js";
import dataRoutes from "./routes/data.js";
dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch {
    res.status(503).json({ status: "error", database: "unavailable" });
  }
});
app.use("/api/auth", authRoutes);
app.use("/api", dataRoutes);
app.use((req, res) => res.status(404).json({ message: "Endpoint not found." }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(500)
    .json({ message: "Unexpected server error. Check backend logs." });
});
const port = Number(process.env.PORT || 5000);
app.listen(port, () =>
  console.log(`Attachment Management API running at http://localhost:${port}`),
);
