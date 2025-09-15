const express = require("express");
const router = express.Router();
const db = require("../database");

const emailRegex = /^\S+@\S+\.\S+$/;

// Create User
router.post("/", (req, res) => {
  const { name, email, phone, company, street, city, zip, lat, lng } = req.body;

  // Validation
  if (!name || !email || !phone || !company || !street || !city || !zip) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  // Validate lat/lng
  const latNum = parseFloat(lat);
  const lngNum = parseFloat(lng);
  if (isNaN(latNum) || isNaN(lngNum)) {
    return res
      .status(400)
      .json({ error: "Latitude and Longitude must be numbers" });
  }

  const sql = `
    INSERT INTO users (name, email, phone, company, street, city, zip, lat, lng)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [name, email, phone, company, street, city, zip, latNum, lngNum],
    function (err) {
      if (err) {
        console.error("DB Insert Error:", err.message);
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, ...req.body });
    }
  );
});

// all users
router.get("/", (req, res) => {
  const sql = "SELECT * FROM users";
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get single user
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM users WHERE id = ?";
  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(row);
  });
});

// Update
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone, company, street, city, zip, lat, lng } = req.body;
  if (
    !name ||
    !email ||
    !phone ||
    !company ||
    !street ||
    !city ||
    !zip ||
    !lat ||
    !lng
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }
  const sql = `
    UPDATE users 
    SET name = ?, email = ?, phone = ?, company = ?, street = ?, city = ?, zip = ?, lat = ?, lng = ?
    WHERE id = ?`;
  db.run(
    sql,
    [name, email, phone, company, street, city, zip, lat, lng, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({
        id,
        name,
        email,
        phone,
        company,
        street,
        city,
        zip,
        lat,
        lng,
      });
    }
  );
});

// Delete
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM users WHERE id = ?";
  db.run(sql, id, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ deletedID: id });
  });
});

module.exports = router;
