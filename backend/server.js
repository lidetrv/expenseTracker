// Import dependencies
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

// Initialize app
const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database('./expenses.db', (err) => {
  if (err) console.error('Error opening database:', err.message);
  else console.log('✅ Connected to SQLite database.');
});

// Create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT,
    date TEXT NOT NULL
  )
`);

// Routes
app.get('/', (req, res) => {
  res.send('Expense Tracker API is running...');
});

// ➕ Add Expense
app.post('/api/expenses', (req, res) => {
  const { title, amount, category, date } = req.body;
  db.run(
    `INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)`,
    [title, amount, category, date],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ id: this.lastID });
    }
  );
});

// 📄 Get All Expenses
app.get('/api/expenses', (req, res) => {
  db.all(`SELECT * FROM expenses ORDER BY date DESC`, [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// ❌ Delete Expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM expenses WHERE id = ?`, id, function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ message: 'Deleted successfully', changes: this.changes });
  });
});

// 🚀 Start server
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

