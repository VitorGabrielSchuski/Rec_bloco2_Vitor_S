// SQLite helper (file-based). This creates a local database file 'data/sqlite.db'
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '..', 'data', 'sqlite.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro abrindo SQLite', err);
  } else {
    console.log('SQLite conectado em', dbPath);
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      valor REAL,
      quantidade INTEGER,
      data_aquisicao TEXT
    )`);
  }
});

module.exports = db;
