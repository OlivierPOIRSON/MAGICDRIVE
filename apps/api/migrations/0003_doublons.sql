-- MAGICDRIVE · 0003 · Doublons
-- Un groupe de doublons rassemble des fichiers identiques D'UN SEUL espace.
-- Les doublons ne sont jamais recherchés entre PRO et PERSO.

CREATE TABLE duplicate_groups (
  id            TEXT NOT NULL PRIMARY KEY,
  space         TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  method        TEXT NOT NULL CHECK (method IN ('md5', 'name_size')), -- empreinte exacte ou nom + taille
  fingerprint   TEXT NOT NULL,                                       -- md5, ou « nom|taille »
  file_count    INTEGER NOT NULL DEFAULT 0 CHECK (file_count >= 0),
  wasted_bytes  INTEGER NOT NULL DEFAULT 0 CHECK (wasted_bytes >= 0), -- espace récupérable estimé
  status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved', 'ignored')),
  scan_id       TEXT,
  detected_at   TEXT NOT NULL DEFAULT (datetime('now')),
  resolved_at   TEXT,
  UNIQUE (space, method, fingerprint),
  UNIQUE (id, space),
  FOREIGN KEY (scan_id, space) REFERENCES drive_scans (id, space)
);
CREATE INDEX idx_duplicate_groups_status ON duplicate_groups (space, status);

CREATE TABLE duplicate_members (
  group_id   TEXT NOT NULL,
  file_id    TEXT NOT NULL,
  space      TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  is_keeper  INTEGER NOT NULL DEFAULT 0 CHECK (is_keeper IN (0, 1)), -- exemplaire à conserver
  PRIMARY KEY (group_id, file_id),
  FOREIGN KEY (group_id, space) REFERENCES duplicate_groups (id, space) ON DELETE CASCADE,
  FOREIGN KEY (file_id, space)  REFERENCES drive_files (id, space) ON DELETE CASCADE
);
CREATE INDEX idx_duplicate_members_file ON duplicate_members (file_id);

-- Un seul exemplaire « à conserver » par groupe.
CREATE UNIQUE INDEX uq_duplicate_un_seul_gardien ON duplicate_members (group_id) WHERE is_keeper = 1;

CREATE TRIGGER trg_duplicate_groups_space_immuable
BEFORE UPDATE OF space ON duplicate_groups
WHEN NEW.space IS NOT OLD.space
BEGIN
  SELECT RAISE(ABORT, 'Changement d''espace interdit (duplicate_groups)');
END;
