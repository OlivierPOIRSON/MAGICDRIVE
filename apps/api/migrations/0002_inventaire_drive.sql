-- MAGICDRIVE · 0002 · Inventaire des Drives (analyses et fichiers)
-- Aucune donnée insérée. Ne modifie aucune table existante.
--
-- Séparation PRO / PERSO :
--   * chaque ligne porte `space` ('pro' | 'perso') ;
--   * les liens entre tables passent par des clés étrangères COMPOSITES (id, space) :
--     une ligne PRO ne peut physiquement pas pointer vers une ligne PERSO ;
--   * des déclencheurs interdisent de changer l'espace d'une ligne après coup.

-- Analyses (scans) d'un espace : une ligne par passage de l'analyseur.
CREATE TABLE drive_scans (
  id            TEXT NOT NULL PRIMARY KEY,
  space         TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  status        TEXT NOT NULL DEFAULT 'running' CHECK (status IN ('running', 'completed', 'failed', 'cancelled')),
  started_at    TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at   TEXT,
  files_seen    INTEGER NOT NULL DEFAULT 0 CHECK (files_seen >= 0),
  bytes_seen    INTEGER NOT NULL DEFAULT 0 CHECK (bytes_seen >= 0),
  error_message TEXT,
  UNIQUE (id, space)
);
CREATE INDEX idx_drive_scans_space_date ON drive_scans (space, started_at);

-- Fichiers et dossiers vus lors des analyses : copie des MÉTADONNÉES uniquement,
-- jamais du contenu des fichiers.
CREATE TABLE drive_files (
  id                TEXT NOT NULL PRIMARY KEY,
  space             TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  drive_file_id     TEXT NOT NULL,                       -- identifiant Google Drive
  name              TEXT NOT NULL,
  mime_type         TEXT NOT NULL,
  is_folder         INTEGER NOT NULL DEFAULT 0 CHECK (is_folder IN (0, 1)),
  parent_drive_id   TEXT,                                -- dossier parent (identifiant Google)
  path              TEXT,                                -- chemin lisible reconstitué
  size_bytes        INTEGER CHECK (size_bytes IS NULL OR size_bytes >= 0),
  md5_checksum      TEXT,                                -- fourni par Google pour les fichiers binaires
  owned_by_me       INTEGER NOT NULL DEFAULT 1 CHECK (owned_by_me IN (0, 1)),
  trashed           INTEGER NOT NULL DEFAULT 0 CHECK (trashed IN (0, 1)),
  created_time      TEXT,                                -- dates Google (ISO 8601)
  modified_time     TEXT,
  viewed_time       TEXT,
  last_scan_id      TEXT,
  first_seen_at     TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen_at      TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (space, drive_file_id),
  UNIQUE (id, space),
  FOREIGN KEY (last_scan_id, space) REFERENCES drive_scans (id, space)
);
CREATE INDEX idx_drive_files_parent   ON drive_files (space, parent_drive_id);
CREATE INDEX idx_drive_files_md5      ON drive_files (space, md5_checksum) WHERE md5_checksum IS NOT NULL;
CREATE INDEX idx_drive_files_size     ON drive_files (space, size_bytes);
CREATE INDEX idx_drive_files_modified ON drive_files (space, modified_time);

-- L'espace d'une ligne est définitif.
CREATE TRIGGER trg_drive_scans_space_immuable
BEFORE UPDATE OF space ON drive_scans
WHEN NEW.space IS NOT OLD.space
BEGIN
  SELECT RAISE(ABORT, 'Changement d''espace interdit (drive_scans)');
END;

CREATE TRIGGER trg_drive_files_space_immuable
BEFORE UPDATE OF space ON drive_files
WHEN NEW.space IS NOT OLD.space
BEGIN
  SELECT RAISE(ABORT, 'Changement d''espace interdit (drive_files)');
END;
