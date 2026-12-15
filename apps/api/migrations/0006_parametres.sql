-- MAGICDRIVE · 0006 · Paramètres
-- Paramètres globaux ou propres à un espace. Aucune valeur n'est insérée :
-- les valeurs par défaut vivent dans le code, la base ne stocke que les choix d'Olivier.

CREATE TABLE app_settings (
  scope       TEXT NOT NULL CHECK (scope IN ('pro', 'perso', 'global')),
  key         TEXT NOT NULL CHECK (length(key) BETWEEN 1 AND 100 AND key GLOB '[a-z]*' AND key NOT GLOB '*[^a-z0-9_.]*'),
  value       TEXT NOT NULL CHECK (json_valid(value)),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (scope, key)
);
