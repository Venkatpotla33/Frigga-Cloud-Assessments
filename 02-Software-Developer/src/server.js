import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const app = express();
const jwtSecret = process.env.JWT_SECRET || "development-only-secret-change-before-production";
const users = new Map();
const applications = new Map();
const statuses = ["Saved", "Applied", "Interview", "Offer", "Rejected"];

app.use(cors());
app.use(express.json({ limit: "100kb" }));
app.use(express.static(new URL("../public/", import.meta.url).pathname));

function auth(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer /, "");
  if (!token) return res.status(401).json({ error: "Authentication required" });
  try {
    req.user = jwt.verify(token, jwtSecret);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

function validateApplication(body) {
  const errors = {};
  if (typeof body.company !== "string" || !body.company.trim()) errors.company = "Company is required";
  if (typeof body.role !== "string" || !body.role.trim()) errors.role = "Role is required";
  if (body.status && !statuses.includes(body.status)) errors.status = "Invalid status";
  if (body.jobLink && !/^https?:\/\//i.test(body.jobLink)) errors.jobLink = "Job link must use http or https";
  if (body.salary !== undefined && body.salary !== "" && (!Number.isFinite(Number(body.salary)) || Number(body.salary) < 0)) errors.salary = "Salary must be zero or greater";
  return errors;
}

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ error: "Name, valid email, and a password of at least 8 characters are required" });
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  if (users.has(normalizedEmail)) return res.status(409).json({ error: "Email is already registered" });
  const user = { id: crypto.randomUUID(), name: name.trim(), email: normalizedEmail, passwordHash: await bcrypt.hash(password, 10) };
  users.set(normalizedEmail, user);
  const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: "7d" });
  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.post("/api/auth/login", async (req, res) => {
  const normalizedEmail = String(req.body?.email || "").trim().toLowerCase();
  const user = users.get(normalizedEmail);
  if (!user || !(await bcrypt.compare(String(req.body?.password || ""), user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: "7d" });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get("/api/applications", auth, (req, res) => {
  const status = req.query.status;
  const search = String(req.query.search || "").trim().toLowerCase();
  let rows = [...applications.values()].filter((row) => row.userId === req.user.sub);
  if (status && status !== "All") rows = rows.filter((row) => row.status === status);
  if (search) rows = rows.filter((row) => `${row.company} ${row.role}`.toLowerCase().includes(search));
  rows.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  res.json({ count: rows.length, applications: rows });
});

app.post("/api/applications", auth, (req, res) => {
  const errors = validateApplication(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ error: "Validation failed", errors });
  const now = new Date().toISOString();
  const row = {
    id: crypto.randomUUID(),
    userId: req.user.sub,
    company: req.body.company.trim(),
    role: req.body.role.trim(),
    status: req.body.status || "Saved",
    appliedDate: req.body.appliedDate || now.slice(0, 10),
    location: String(req.body.location || "").trim(),
    jobLink: String(req.body.jobLink || "").trim(),
    salary: req.body.salary === "" || req.body.salary == null ? null : Number(req.body.salary),
    notes: String(req.body.notes || "").trim(),
    createdAt: now,
    updatedAt: now
  };
  applications.set(row.id, row);
  res.status(201).json({ application: row });
});

app.put("/api/applications/:id", auth, (req, res) => {
  const row = applications.get(req.params.id);
  if (!row || row.userId !== req.user.sub) return res.status(404).json({ error: "Application not found" });
  const errors = validateApplication(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ error: "Validation failed", errors });
  const allowed = ["company", "role", "status", "appliedDate", "location", "jobLink", "salary", "notes"];
  for (const key of allowed) if (Object.prototype.hasOwnProperty.call(req.body, key)) row[key] = key === "salary" ? (req.body[key] === "" ? null : Number(req.body[key])) : req.body[key];
  row.updatedAt = new Date().toISOString();
  res.json({ application: row });
});

app.delete("/api/applications/:id", auth, (req, res) => {
  const row = applications.get(req.params.id);
  if (!row || row.userId !== req.user.sub) return res.status(404).json({ error: "Application not found" });
  applications.delete(req.params.id);
  res.json({ message: "Application deleted" });
});

app.get("/api/applications/stats/summary", auth, (req, res) => {
  const stats = Object.fromEntries(statuses.map((status) => [status, 0]));
  for (const row of applications.values()) if (row.userId === req.user.sub) stats[row.status]++;
  res.json({ stats: { ...stats, total: Object.values(stats).reduce((a, b) => a + b, 0) } });
});

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

export { app, users, applications };

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`Pipeline API listening on http://localhost:${port}`));
}
