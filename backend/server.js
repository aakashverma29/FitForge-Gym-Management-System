const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const db = new Database("fitforge.db");

// Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    membership TEXT,
    status TEXT DEFAULT 'Active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS trainers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialty TEXT,
    experience TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER,
    amount REAL NOT NULL,
    payment_method TEXT,
    payment_date TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER NOT NULL,
    status TEXT NOT NULL,
    check_in TEXT,
    attendance_date TEXT DEFAULT CURRENT_DATE
  );

  CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER,
    trainer_id INTEGER,
    name TEXT NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Home
app.get("/", (req, res) => {
  res.json({
    message: "FitForge Backend is running successfully! 💪",
    status: "OK"
  });
});

// ==================== MEMBERS ====================

// Get members
app.get("/api/members", (req, res) => {
  const members = db
    .prepare("SELECT * FROM members ORDER BY id DESC")
    .all();

  res.json(members);
});

// Add member
app.post("/api/members", (req, res) => {
  const { name, email, phone, membership, status } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Member name is required"
    });
  }

  const result = db.prepare(`
    INSERT INTO members
    (name, email, phone, membership, status)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    name,
    email || "",
    phone || "",
    membership || "",
    status || "Active"
  );

  res.status(201).json({
    message: "Member added successfully",
    id: result.lastInsertRowid
  });
});

// Update member
app.put("/api/members/:id", (req, res) => {
  const { name, email, phone, membership, status } = req.body;

  db.prepare(`
    UPDATE members
    SET name = ?, email = ?, phone = ?, membership = ?, status = ?
    WHERE id = ?
  `).run(
    name,
    email || "",
    phone || "",
    membership || "",
    status || "Active",
    req.params.id
  );

  res.json({
    message: "Member updated successfully"
  });
});

// Delete member
app.delete("/api/members/:id", (req, res) => {
  db.prepare("DELETE FROM members WHERE id = ?")
    .run(req.params.id);

  res.json({
    message: "Member deleted successfully"
  });
});

// ==================== TRAINERS ====================

// Get trainers
app.get("/api/trainers", (req, res) => {
  const trainers = db
    .prepare("SELECT * FROM trainers ORDER BY id DESC")
    .all();

  res.json(trainers);
});

// Add trainer
app.post("/api/trainers", (req, res) => {
  const { name, specialty, experience } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Trainer name is required"
    });
  }

  const result = db.prepare(`
    INSERT INTO trainers
    (name, specialty, experience)
    VALUES (?, ?, ?)
  `).run(
    name,
    specialty || "",
    experience || ""
  );

  res.status(201).json({
    message: "Trainer added successfully",
    id: result.lastInsertRowid
  });
});

// Delete trainer
app.delete("/api/trainers/:id", (req, res) => {
  db.prepare("DELETE FROM trainers WHERE id = ?")
    .run(req.params.id);

  res.json({
    message: "Trainer deleted successfully"
  });
});

// ==================== PAYMENTS ====================

// Get payments
app.get("/api/payments", (req, res) => {
  const payments = db.prepare(`
    SELECT
      payments.*,
      members.name AS member_name
    FROM payments
    LEFT JOIN members
      ON payments.member_id = members.id
    ORDER BY payments.id DESC
  `).all();

  res.json(payments);
});

// Add payment
app.post("/api/payments", (req, res) => {
  const {
    member_id,
    amount,
    payment_method,
    payment_date
  } = req.body;

  if (!amount) {
    return res.status(400).json({
      message: "Payment amount is required"
    });
  }

  const result = db.prepare(`
    INSERT INTO payments
    (member_id, amount, payment_method, payment_date)
    VALUES (?, ?, ?, ?)
  `).run(
    member_id || null,
    amount,
    payment_method || "Cash",
    payment_date || new Date().toISOString().split("T")[0]
  );

  res.status(201).json({
    message: "Payment added successfully",
    id: result.lastInsertRowid
  });
});

// Delete payment
app.delete("/api/payments/:id", (req, res) => {
  db.prepare("DELETE FROM payments WHERE id = ?")
    .run(req.params.id);

  res.json({
    message: "Payment deleted successfully"
  });
});

// ==================== ATTENDANCE ====================

// Get attendance
app.get("/api/attendance", (req, res) => {
  const attendance = db.prepare(`
    SELECT
      attendance.*,
      members.name AS member_name
    FROM attendance
    LEFT JOIN members
      ON attendance.member_id = members.id
    ORDER BY attendance.id DESC
  `).all();

  res.json(attendance);
});

// Mark attendance
app.post("/api/attendance", (req, res) => {
  const {
    member_id,
    status,
    check_in
  } = req.body;

  if (!member_id || !status) {
    return res.status(400).json({
      message: "Member and attendance status are required"
    });
  }

  const result = db.prepare(`
    INSERT INTO attendance
    (member_id, status, check_in)
    VALUES (?, ?, ?)
  `).run(
    member_id,
    status,
    check_in || ""
  );

  res.status(201).json({
    message: "Attendance marked successfully",
    id: result.lastInsertRowid
  });
});

// ==================== WORKOUTS ====================

// Get workouts
app.get("/api/workouts", (req, res) => {
  const workouts = db.prepare(`
    SELECT
      workouts.*,
      members.name AS member_name,
      trainers.name AS trainer_name
    FROM workouts
    LEFT JOIN members
      ON workouts.member_id = members.id
    LEFT JOIN trainers
      ON workouts.trainer_id = trainers.id
    ORDER BY workouts.id DESC
  `).all();

  res.json(workouts);
});

// Add workout
app.post("/api/workouts", (req, res) => {
  const {
    member_id,
    trainer_id,
    name,
    description
  } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Workout name is required"
    });
  }

  const result = db.prepare(`
    INSERT INTO workouts
    (member_id, trainer_id, name, description)
    VALUES (?, ?, ?, ?)
  `).run(
    member_id || null,
    trainer_id || null,
    name,
    description || ""
  );

  res.status(201).json({
    message: "Workout added successfully",
    id: result.lastInsertRowid
  });
});

// Delete workout
app.delete("/api/workouts/:id", (req, res) => {
  db.prepare("DELETE FROM workouts WHERE id = ?")
    .run(req.params.id);

  res.json({
    message: "Workout deleted successfully"
  });
});

// ==================== DASHBOARD ====================

app.get("/api/dashboard", (req, res) => {
  const totalMembers = db
    .prepare("SELECT COUNT(*) AS count FROM members")
    .get().count;

  const activeMembers = db
    .prepare(`
      SELECT COUNT(*) AS count
      FROM members
      WHERE status = 'Active'
    `)
    .get().count;

  const totalRevenue = db
    .prepare(`
      SELECT COALESCE(SUM(amount), 0) AS total
      FROM payments
    `)
    .get().total;

  const totalAttendance = db
    .prepare(`
      SELECT COUNT(*) AS count
      FROM attendance
      WHERE status = 'Present'
    `)
    .get().count;

  res.json({
    totalMembers,
    activeMembers,
    totalRevenue,
    totalAttendance
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log("");
  console.log("======================================");
  console.log("   FitForge Backend Started 🚀");
  console.log("======================================");
  console.log(`Local:   http://localhost:${PORT}`);
  console.log(`Network: http://192.168.1.7:${PORT}`);
  console.log("======================================");
});