-- MAGICDRIVE · 0005 · Journal d'audit (historique)
-- Journal en AJOUT SEUL : aucune ligne ne peut être modifiée ni supprimée.
-- Il trace tout ce qui compte : connexions, analyses, propositions, validations,
-- exécutions, quarantaines, restaurations, changements de paramètres et de protections.

CREATE TABLE audit_events (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  scope        TEXT NOT NULL CHECK (scope IN ('pro', 'perso', 'global')),
  event_type   TEXT NOT NULL,                        -- ex. 'scan.completed', 'operation.approved'
  actor        TEXT NOT NULL CHECK (actor IN ('user', 'system', 'automation')),
  target_type  TEXT,                                 -- ex. 'file', 'operation', 'setting'
  target_id    TEXT,
  details      TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(details)),
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_audit_scope_date ON audit_events (scope, created_at);
CREATE INDEX idx_audit_target     ON audit_events (target_type, target_id);

CREATE TRIGGER trg_audit_pas_de_modification
BEFORE UPDATE ON audit_events
BEGIN
  SELECT RAISE(ABORT, 'Le journal d''audit ne peut pas être modifié');
END;

CREATE TRIGGER trg_audit_pas_de_suppression
BEFORE DELETE ON audit_events
BEGIN
  SELECT RAISE(ABORT, 'Le journal d''audit ne peut pas être effacé');
END;
