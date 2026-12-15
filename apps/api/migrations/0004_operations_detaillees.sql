-- MAGICDRIVE · 0004 · Détail des opérations
-- La table existante `operations_log` (0001) reste l'en-tête d'une opération.
-- `operation_items` décrit chaque action unitaire prévue sur un fichier, avec l'état
-- AVANT (pour pouvoir restaurer) et l'état APRÈS.
--
-- Aucune action n'est exécutée par la base : elle ne fait qu'enregistrer.
-- L'application ne pourra exécuter qu'un élément au statut 'approved' (validation d'Olivier).

CREATE TABLE operation_items (
  id              TEXT NOT NULL PRIMARY KEY,
  operation_id    TEXT NOT NULL REFERENCES operations_log (id) ON DELETE CASCADE,
  space           TEXT NOT NULL CHECK (space IN ('pro', 'perso')),
  file_id         TEXT NOT NULL,
  action          TEXT NOT NULL CHECK (action IN ('quarantine', 'restore', 'move', 'rename', 'archive')),
  before_state    TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(before_state)), -- nom, parent… avant
  after_state     TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(after_state)),  -- état visé
  status          TEXT NOT NULL DEFAULT 'proposed'
                    CHECK (status IN ('proposed', 'approved', 'done', 'failed', 'cancelled', 'blocked')),
  error_message   TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  approved_at     TEXT,
  executed_at     TEXT,
  FOREIGN KEY (file_id, space) REFERENCES drive_files (id, space)
);
CREATE INDEX idx_operation_items_operation ON operation_items (operation_id);
CREATE INDEX idx_operation_items_status    ON operation_items (space, status);

-- Séparation : un élément doit appartenir au même espace que son opération.
CREATE TRIGGER trg_operation_items_meme_espace
BEFORE INSERT ON operation_items
WHEN (SELECT space FROM operations_log WHERE id = NEW.operation_id) IS NOT NEW.space
BEGIN
  SELECT RAISE(ABORT, 'L''élément et son opération doivent être dans le même espace');
END;

CREATE TRIGGER trg_operation_items_space_immuable
BEFORE UPDATE OF space, operation_id, file_id ON operation_items
WHEN NEW.space IS NOT OLD.space OR NEW.operation_id IS NOT OLD.operation_id OR NEW.file_id IS NOT OLD.file_id
BEGIN
  SELECT RAISE(ABORT, 'Espace, opération et fichier d''un élément sont définitifs');
END;

-- Protection des dossiers intouchables (table existante `protected_folders`, non modifiée).
-- Garde-fou en base : refuse toute action qui vise un dossier protégé lui-même,
-- ou un élément situé DIRECTEMENT dans un dossier protégé.
-- (Les sous-dossiers plus profonds sont vérifiés par l'application, qui remonte toute l'arborescence.)
CREATE TRIGGER trg_operation_items_dossier_protege
BEFORE INSERT ON operation_items
WHEN EXISTS (
  SELECT 1
  FROM drive_files f
  JOIN protected_folders p ON p.space = f.space
  WHERE f.id = NEW.file_id
    AND f.space = NEW.space
    AND (p.drive_folder_id = f.drive_file_id
         OR (p.include_children = 1 AND p.drive_folder_id = f.parent_drive_id))
)
BEGIN
  SELECT RAISE(ABORT, 'Élément protégé : action refusée');
END;

-- Même garde-fou au moment de l'approbation (un dossier a pu être protégé entre-temps).
CREATE TRIGGER trg_operation_items_dossier_protege_approbation
BEFORE UPDATE OF status ON operation_items
WHEN NEW.status = 'approved' AND EXISTS (
  SELECT 1
  FROM drive_files f
  JOIN protected_folders p ON p.space = f.space
  WHERE f.id = NEW.file_id
    AND (p.drive_folder_id = f.drive_file_id
         OR (p.include_children = 1 AND p.drive_folder_id = f.parent_drive_id))
)
BEGIN
  SELECT RAISE(ABORT, 'Élément protégé : approbation refusée');
END;

-- Une action ne peut être marquée exécutée que si elle a été approuvée.
CREATE TRIGGER trg_operation_items_approbation_obligatoire
BEFORE UPDATE OF status ON operation_items
WHEN NEW.status = 'done' AND OLD.status IS NOT 'approved'
BEGIN
  SELECT RAISE(ABORT, 'Action non approuvée : exécution refusée');
END;

-- Quarantaine (table existante `quarantine_items`, non modifiée) : nouveaux garde-fous.
-- 1) on ne met jamais en quarantaine un dossier protégé ni un élément situé directement dedans ;
CREATE TRIGGER trg_quarantaine_dossier_protege
BEFORE INSERT ON quarantine_items
WHEN EXISTS (
  SELECT 1 FROM protected_folders p
  WHERE p.space = NEW.space
    AND (p.drive_folder_id = NEW.drive_file_id
         OR (p.include_children = 1 AND p.drive_folder_id = NEW.original_parent_id))
)
BEGIN
  SELECT RAISE(ABORT, 'Élément protégé : mise en quarantaine refusée');
END;

-- 2) une mise en quarantaine liée à une opération doit être du même espace que celle-ci.
CREATE TRIGGER trg_quarantaine_meme_espace
BEFORE INSERT ON quarantine_items
WHEN NEW.operation_id IS NOT NULL
 AND (SELECT space FROM operations_log WHERE id = NEW.operation_id) IS NOT NEW.space
BEGIN
  SELECT RAISE(ABORT, 'La quarantaine et son opération doivent être dans le même espace');
END;
