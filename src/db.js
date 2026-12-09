import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DB_PATH } from './config.js';

export function openDb(path = DB_PATH) {
  mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS runs (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      kind        TEXT NOT NULL,
      started_at  TEXT NOT NULL,
      finished_at TEXT,
      notes       TEXT
    );

    -- Uma linha por app, por lista, por coleta.
    CREATE TABLE IF NOT EXISTS rankings (
      run_id       INTEGER NOT NULL REFERENCES runs(id),
      collected_at TEXT NOT NULL,
      country      TEXT NOT NULL,
      genre_id     INTEGER NOT NULL,
      list         TEXT NOT NULL,
      position     INTEGER NOT NULL,
      app_id       TEXT NOT NULL,
      name         TEXT NOT NULL,
      artist       TEXT,
      price        REAL,
      currency     TEXT,
      category     TEXT,
      release_date TEXT,
      PRIMARY KEY (run_id, country, genre_id, list, position)
    );
    CREATE INDEX IF NOT EXISTS rankings_app ON rankings(app_id);
  `);
  return db;
}

export function latestRunId(db, kind) {
  return db.prepare('SELECT max(id) AS id FROM runs WHERE kind = ? AND finished_at IS NOT NULL').get(kind)?.id ?? null;
}
