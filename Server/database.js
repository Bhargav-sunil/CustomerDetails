const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbName = path.join(__dirname, "users.db");
const db = new sqlite3.Database(dbName);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      company TEXT NOT NULL,
      street TEXT NOT NULL,
      city TEXT NOT NULL,
      zip TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL
    )`);
});

module.exports = db;
