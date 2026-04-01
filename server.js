const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// ✅ DATABASE CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hospital_hr_system",
});

db.connect((err) => {
  if (err) {
    console.log("DB ERROR:", err);
  } else {
    console.log("Connected to MySQL");
  }
});


// ================= USERS =================

// ADD USER
app.post("/api/users", (req, res) => {
  const { username, password } = req.body;

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.log("USER INSERT ERROR:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "User added" });
  });
});

// GET USERS
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


// ================= RECRUITMENT =================

// ADD RECRUITMENT (LINKED TO USER)
app.post("/api/recruitment", (req, res) => {
  const { user_id, hire_date, salary, status } = req.body;

  const sql = `
    INSERT INTO recruitment (user_id, hire_date, salary, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [user_id, hire_date, salary, status], (err, result) => {
    if (err) {
      console.log("RECRUIT ERROR:", err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Recruitment added" });
  });
});

// GET RECRUITMENT WITH USER NAME
app.get("/api/recruitment", (req, res) => {
  const sql = `
    SELECT recruitment.*, users.username
    FROM recruitment
    JOIN users ON recruitment.user_id = users.id
    ORDER BY recruitment.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log("FETCH RECRUIT ERROR:", err);
      return res.status(500).json({ error: err.message });
    }          

    res.json(result);
  });
});


// ================= START SERVER =================

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});