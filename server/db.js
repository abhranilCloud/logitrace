const Database = require('better-sqlite3'); const path = require('path'); const db = new Database(path.join(__dirname, '../logitrace.db')); db.pragma('journal_mode = WAL'); db.exec("CREATE TABLE IF NOT EXISTS inventory (id TEXT PRIMARY KEY, item_name TEXT NOT NULL, sku TEXT UNIQUE NOT NULL, quantity INTEGER DEFAULT 0, location TEXT); CREATE TABLE IF NOT EXISTS shipments (id TEXT PRIMARY KEY, tracking_code TEXT UNIQUE NOT NULL, status TEXT DEFAULT 'in_transit', destination TEXT);"); module.exports = db;

// WAL mode pragma

// WAL mode
