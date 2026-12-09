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

    -- Detalhes do app em cada loja (lookup). exists_in_store = 0 quando a loja do país não devolve o app.
    CREATE TABLE IF NOT EXISTS app_details (
      app_id            TEXT NOT NULL,
      country           TEXT NOT NULL,
      fetched_at        TEXT NOT NULL,
      exists_in_store   INTEGER NOT NULL,
      name              TEXT,
      artist            TEXT,
      primary_genre     TEXT,
      genres            TEXT,
      price             REAL,
      formatted_price   TEXT,
      rating_count      INTEGER,
      avg_rating        REAL,
      languages         TEXT,
      has_portuguese    INTEGER,
      release_date      TEXT,
      version_date      TEXT,
      url               TEXT,
      description       TEXT,
      PRIMARY KEY (app_id, country)
    );

    -- Compras dentro do app, lidas da página pública (a API de lookup não informa).
    CREATE TABLE IF NOT EXISTS app_iap (
      app_id     TEXT NOT NULL,
      country    TEXT NOT NULL,
      fetched_at TEXT NOT NULL,
      has_iap    INTEGER,
      PRIMARY KEY (app_id, country)
    );
  `);
  return db;
}

export function latestRunId(db, kind) {
  return db.prepare('SELECT max(id) AS id FROM runs WHERE kind = ? AND finished_at IS NOT NULL').get(kind)?.id ?? null;
}
