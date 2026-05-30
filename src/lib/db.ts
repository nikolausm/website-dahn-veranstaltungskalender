import Database from 'better-sqlite3'
import path from 'node:path'
import fs from 'node:fs'

// Single shared SQLite connection. The database file lives in /data which is
// gitignored. In serverless/edge-less Node hosting this persists on disk.
const DATA_DIR = path.join(process.cwd(), 'data')
const DB_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, 'calendar.db')

declare global {
  // eslint-disable-next-line no-var
  var __dahnDb: Database.Database | undefined
}

function init(): Database.Database {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
  const db = new Database(DB_PATH)
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      organizer TEXT,
      description TEXT,
      location TEXT,
      start_date TEXT NOT NULL,        -- ISO date YYYY-MM-DD
      end_date TEXT,                   -- ISO date YYYY-MM-DD (inclusive); null = single day
      start_time TEXT,                 -- HH:MM (optional)
      end_time TEXT,                   -- HH:MM (optional)
      all_day INTEGER NOT NULL DEFAULT 1,
      url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_events_start ON events(start_date);
  `)

  return db
}

export function getDb(): Database.Database {
  if (!global.__dahnDb) {
    global.__dahnDb = init()
  }
  return global.__dahnDb
}
