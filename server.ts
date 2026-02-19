import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("cinestream.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );
  CREATE TABLE IF NOT EXISTS watchlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    movie_id TEXT,
    movie_title TEXT,
    movie_poster TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Routes
  app.post("/api/auth/register", (req, res) => {
    const { username, password } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (username, password) VALUES (?, ?)");
      const info = stmt.run(username, password);
      res.json({ success: true, userId: info.lastInsertRowid });
    } catch (error: any) {
      res.status(400).json({ success: false, message: "Username already exists" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE username = ? AND password = ?").get(username, password) as any;
    if (user) {
      res.json({ success: true, user: { id: user.id, username: user.username } });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  // Watchlist Routes
  app.get("/api/watchlist/:userId", (req, res) => {
    const { userId } = req.params;
    const list = db.prepare("SELECT * FROM watchlist WHERE user_id = ?").all(userId);
    res.json(list);
  });

  app.post("/api/watchlist", (req, res) => {
    const { userId, movieId, movieTitle, moviePoster } = req.body;
    const existing = db.prepare("SELECT id FROM watchlist WHERE user_id = ? AND movie_id = ?").get(userId, movieId);
    if (existing) {
      return res.json({ success: true, message: "Already in list" });
    }
    db.prepare("INSERT INTO watchlist (user_id, movie_id, movie_title, movie_poster) VALUES (?, ?, ?, ?)").run(userId, movieId, movieTitle, moviePoster);
    res.json({ success: true });
  });

  app.delete("/api/watchlist/:userId/:movieId", (req, res) => {
    const { userId, movieId } = req.params;
    db.prepare("DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?").run(userId, movieId);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
