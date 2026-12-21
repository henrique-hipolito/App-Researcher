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

    -- Avaliações escritas (feed RSS, até 500 mais recentes por app e país).
    CREATE TABLE IF NOT EXISTS reviews (
      review_id   TEXT NOT NULL,
      app_id      TEXT NOT NULL,
      country     TEXT NOT NULL,
      fetched_at  TEXT NOT NULL,
      rating      INTEGER NOT NULL,
      title       TEXT,
      content     TEXT,
      version     TEXT,
      updated     TEXT,
      vote_sum    INTEGER,
      vote_count  INTEGER,
      author      TEXT,
      PRIMARY KEY (review_id, country)
    );
    CREATE INDEX IF NOT EXISTS reviews_app ON reviews(app_id, country);

    -- Apps e países cuja coleta de avaliações terminou sem erro.
    CREATE TABLE IF NOT EXISTS review_fetches (
      app_id      TEXT NOT NULL,
      country     TEXT NOT NULL,
      finished_at TEXT NOT NULL,
      total       INTEGER NOT NULL,
      PRIMARY KEY (app_id, country)
    );

    CREATE TABLE IF NOT EXISTS theme_apps (
      theme  TEXT NOT NULL,
      app_id TEXT NOT NULL,
      label  TEXT,
      PRIMARY KEY (theme, app_id)
    );

    -- Apps escolhidos para a coleta de avaliações. source: 'sinais' (npm run select) ou 'busca' (npm run competitors).
    CREATE TABLE IF NOT EXISTS selected_apps (
      app_id       TEXT PRIMARY KEY,
      source       TEXT NOT NULL,
      name         TEXT,
      genre        TEXT,
      fronts       TEXT,
      signals      TEXT,
      score        REAL,
      main_country TEXT NOT NULL,
      selected_at  TEXT NOT NULL
    );

    -- Resultados da Search API, por necessidade e termo.
    CREATE TABLE IF NOT EXISTS search_results (
      need       TEXT NOT NULL,
      term       TEXT NOT NULL,
      country    TEXT NOT NULL,
      position   INTEGER NOT NULL,
      app_id     TEXT NOT NULL,
      relevant   INTEGER NOT NULL,
      fetched_at TEXT NOT NULL,
      PRIMARY KEY (term, country, position)
    );

    -- Compras dentro do app, lidas da página pública (a API de lookup não informa).
    CREATE TABLE IF NOT EXISTS app_iap (
      app_id     TEXT NOT NULL,
      country    TEXT NOT NULL,
      fetched_at TEXT NOT NULL,
      has_iap    INTEGER,
      PRIMARY KEY (app_id, country)
    );

    -- Um lote enviado à Batch API (npm run group).
    CREATE TABLE IF NOT EXISTS llm_batches (
      batch_id   TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      model      TEXT NOT NULL,
      n          INTEGER NOT NULL,
      worst_usd  REAL NOT NULL,
      status     TEXT NOT NULL,         -- 'enviado' ou 'concluido'
      cost_usd   REAL,
      ids        TEXT NOT NULL          -- JSON {custom_id: [review_id do #1, #2, ...]}, gravado no envio
    );

    -- Agrupamento das avaliações de um app num país. result: JSON com resumo, reclamacoes, pedidos e elogios.
    CREATE TABLE IF NOT EXISTS review_groups (
      app_id        TEXT NOT NULL,
      country       TEXT NOT NULL,
      model         TEXT NOT NULL,
      batch_id      TEXT,
      status        TEXT NOT NULL,      -- 'ok', 'cortado' (bateu no teto de saída), 'recusado' ou 'erro'
      n_reviews     INTEGER NOT NULL,
      result        TEXT,
      input_tokens  INTEGER,
      output_tokens INTEGER,
      cost_usd      REAL,
      finished_at   TEXT NOT NULL,
      PRIMARY KEY (app_id, country)
    );
  `);
  return db;
}

export function latestRunId(db, kind) {
  return db.prepare('SELECT max(id) AS id FROM runs WHERE kind = ? AND finished_at IS NOT NULL').get(kind)?.id ?? null;
}

export function saveDetails(db, appId, country, d) {
  db.prepare(`
    INSERT INTO app_details (app_id, country, fetched_at, exists_in_store, name, artist, primary_genre, genres, price, formatted_price,
      rating_count, avg_rating, languages, has_portuguese, release_date, version_date, url, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (app_id, country) DO UPDATE SET
      fetched_at = excluded.fetched_at, exists_in_store = excluded.exists_in_store, name = excluded.name, artist = excluded.artist,
      primary_genre = excluded.primary_genre, genres = excluded.genres, price = excluded.price, formatted_price = excluded.formatted_price,
      rating_count = excluded.rating_count, avg_rating = excluded.avg_rating, languages = excluded.languages,
      has_portuguese = excluded.has_portuguese, release_date = excluded.release_date, version_date = excluded.version_date,
      url = excluded.url, description = excluded.description`).run(
    appId, country, new Date().toISOString(), d ? 1 : 0, d?.name ?? null, d?.artist ?? null, d?.primaryGenre ?? null,
    d?.genres ?? null, d?.price ?? null, d?.formattedPrice ?? null, d?.ratingCount ?? null, d?.avgRating ?? null,
    d?.languages ?? null, d ? (d.hasPortuguese ? 1 : 0) : null, d?.releaseDate ?? null, d?.versionDate ?? null,
    d?.url ?? null, d?.description ?? null);
}
