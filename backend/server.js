require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Access denied. Please login." });
  }
  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ success: false, message: "Admin access required" });
  }
  next();
};

app.get("/", (req, res) => {
  res.send("Khalil Hub Backend Running");
});

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ success: false, message: "Please enter valid information. Password must be at least 6 characters." });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')`;
    db.query(sql, [name.trim(), email.trim(), hashedPassword], (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ success: false, message: "This email is already registered. Please use another email." });
        }
        console.error("Signup database error:", err);
        return res.status(500).json({ success: false, message: "Signup failed" });
      }
      res.json({ success: true, message: "Account created successfully" });
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Signup failed" });
  }
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }
  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (result.length === 0) return res.status(401).json({ success: false, message: "Invalid email or password" });
    const user = result[0];
    try {
      let validPassword;
      if (user.password.startsWith("$2")) {
        validPassword = await bcrypt.compare(password, user.password);
      } else {
        validPassword = password === user.password;
        if (validPassword) {
          const hashedPassword = await bcrypt.hash(password, 10);
          db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, user.id], (updateError) => {
            if (updateError) console.error("Password update failed:", updateError);
          });
        }
      }
      if (!validPassword) return res.status(401).json({ success: false, message: "Invalid email or password" });
      const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
      res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Login failed" });
    }
  });
});

app.post("/add-event", verifyToken, verifyAdmin, (req, res) => {
  const { category, title, location, event_date, event_time, price, spots } = req.body;
  if (!category || !title || !location || !event_date) {
    return res.status(400).json({ success: false, message: "Please fill in the required event fields" });
  }
  const sql = `INSERT INTO events (category, title, location, event_date, event_time, price, spots) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [category, title, location, event_date, event_time, price, spots], (err, result) => {
    if (err) { console.error("Add event error:", err); return res.status(500).json({ success: false, message: "Failed to add event" }); }
    res.json({ success: true, message: "Event Added Successfully", id: result.insertId });
  });
});

app.get("/events", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to load events" });
    res.json(result);
  });
});

app.put("/events/:id", verifyToken, verifyAdmin, (req, res) => {
  const { category, title, location, event_date, event_time, price, spots } = req.body;
  const eventId = Number(req.params.id);
  if (!Number.isInteger(eventId) || eventId <= 0) return res.status(400).json({ success: false, message: "Invalid event ID" });
  if (!category || !title || !location || !event_date || event_time == null || price == null || spots == null || !Number.isInteger(Number(spots)) || Number(spots) < 0) {
    return res.status(400).json({ success: false, message: "Please fill in all event fields correctly" });
  }
  const sql = `UPDATE events SET category = ?, title = ?, location = ?, event_date = ?, event_time = ?, price = ?, spots = ? WHERE id = ?`;
  db.query(sql, [category, title, location, event_date, event_time, price, Number(spots), eventId], (err, result) => {
    if (err) { console.error("Update event error:", err); return res.status(500).json({ success: false, message: "Failed to update event" }); }
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Event not found or no changes made" });
    res.json({ success: true, message: "Event updated successfully" });
  });
});

app.delete("/events/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query("DELETE FROM events WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, message: "Event deleted successfully" });
  });
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ success: false, message: "Please fill in all fields" });
  db.query("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)", [name, email, message], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to send message" });
    res.json({ success: true, message: "Message sent successfully" });
  });
});

app.get("/messages", verifyToken, verifyAdmin, (req, res) => {
  db.query("SELECT * FROM messages ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.delete("/messages/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query("DELETE FROM messages WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Message not found" });
    res.json({ success: true, message: "Message deleted successfully" });
  });
});

app.post("/events/:id/register", verifyToken, (req, res) => {
  const eventId = Number(req.params.id);
  const userId = req.user.id;
  if (!Number.isInteger(eventId) || eventId <= 0) return res.status(400).json({ success: false, message: "Invalid event ID" });
  db.query("SELECT * FROM events WHERE id = ?", [eventId], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (result.length === 0) return res.status(404).json({ success: false, message: "Event not found" });
    if (result[0].spots <= 0) return res.status(400).json({ success: false, message: "No spots left" });
    db.query("INSERT INTO registrations (user_id, event_id) VALUES (?, ?)", [userId, eventId], (err2) => {
      if (err2) {
        if (err2.code === "ER_DUP_ENTRY") return res.status(409).json({ success: false, message: "Already registered" });
        return res.status(500).json({ success: false, message: "Failed to register" });
      }
      db.query("UPDATE events SET spots = spots - 1 WHERE id = ?", [eventId]);
      res.json({ success: true, message: "Registered successfully" });
    });
  });
});

app.delete("/events/:id/register", verifyToken, (req, res) => {
  const eventId = Number(req.params.id);
  const userId = req.user.id;
  db.query("DELETE FROM registrations WHERE user_id = ? AND event_id = ?", [userId, eventId], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to unregister" });
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Not registered" });
    db.query("UPDATE events SET spots = spots + 1 WHERE id = ?", [eventId]);
    res.json({ success: true, message: "Unregistered successfully" });
  });
});

app.get("/my-registrations", verifyToken, (req, res) => {
  db.query("SELECT event_id FROM registrations WHERE user_id = ?", [req.user.id], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to load registrations" });
    res.json(result.map(r => r.event_id));
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});