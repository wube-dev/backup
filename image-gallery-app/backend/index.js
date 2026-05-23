require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Database pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const db = pool.promise();

// Check DB connection
db.getConnection()
  .then(() => console.log("✅ Database Connected Successfully"))
  .catch((err) => console.error("❌ Database NOT connected:", err));

// Create Images table
app.get("/install", async (req, res) => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS Images (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    res.json({ success: true, message: "✅ Table created" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Add new image
app.post("/images", async (req, res) => {
  const { name, image_url } = req.body;
  if (!name || !image_url)
    return res
      .status(400)
      .json({ success: false, error: "Name & image required" });

  try {
    await db.query("INSERT INTO Images (name, image_url) VALUES (?, ?)", [
      name,
      image_url,
    ]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all images
app.get("/images", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM Images ORDER BY created_at DESC"
    );
    res.json({ success: true, images: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
