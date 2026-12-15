-- MAGICDRIVE : schéma initial (phase 0, préparé, aucune donnée réelle).
-- Principe : chaque ligne porte son espace ('pro' | 'perso') ; les requêtes futures
-- filtreront toujours par espace pour garantir la séparation PRO / PERSO.

-- Comptes Google connectés : au plus un par espace.
CREATE TABLE IF NOT EXISTS drive_accounts (
  id            TEXT PRIMARY KEY,
  space         TEXT NOT NULL UNIQUE CHECK (space IN ('pro', 'perso')),
  google_email  TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Jetons OAuth : refresh token chiffré (AES-GCM, clé TOKEN_ENCRYPTION_KEY hors base).
CREATE TABLE IF NOT EXISTS oauth_tokens (
  account_id              TEXT PRIMARY KEY REFERENCES drive_accounts(id) ON DELETE CASCADE,
  refresh_token_cipher    TEXT NOT NULL,
  refresh_token_iv        TEXT NOT NULL,
  scope                   TEXT NOT NULL,
  updated_at              TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Dossiers déclarés intouchables : aucune opération ne pourra les cibler.
CREATE TABLE IF NOT EXISTS protected_folders (
  id               TEXT PRIMARY KEY,
  space            TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  drive_folder_id  TEXT NOT NULL,
  label            TEXT,
  include_children INTEGER NOT NULL DEFAULT 1 CHECK (include_children IN (0, 1)),
  created_at       TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (space, drive_folder_id)
);

-- Historique des opérations (analyses, propositions, actions validées).
CREATE TABLE IF NOT EXISTS operations_log (
  id          TEXT PRIMARY KEY,
  space       TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  type        TEXT NOT NULL,
  status      TEXT NOT NULL CHECK (status IN ('proposed', 'approved', 'done', 'failed', 'cancelled')),
  details     TEXT NOT NULL DEFAULT '{}',
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_operations_space_date ON operations_log (space, created_at);

-- Quarantaine : éléments écartés mais restaurables à leur emplacement d'origine.
CREATE TABLE IF NOT EXISTS quarantine_items (
  id                  TEXT PRIMARY KEY,
  space               TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  drive_file_id       TEXT NOT NULL,
  original_name       TEXT NOT NULL,
  original_parent_id  TEXT NOT NULL,
  operation_id        TEXT REFERENCES operations_log(id),
  quarantined_at      TEXT NOT NULL DEFAULT (datetime('now')),
  restored_at         TEXT
);
CREATE INDEX IF NOT EXISTS idx_quarantine_space ON quarantine_items (space, restored_at);
