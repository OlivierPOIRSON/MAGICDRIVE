/**
 * Tests du schéma D1 : applique TOUTES les migrations sur une base SQLite en mémoire
 * (jetable, jamais la production) et vérifie les garde-fous.
 * D1 repose sur SQLite et applique les clés étrangères : on les active ici aussi.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { beforeEach, describe, expect, it } from 'vitest';

const DIR = join(__dirname, '..', 'migrations');
const FICHIERS = readdirSync(DIR).filter((f) => f.endsWith('.sql')).sort();

let db: DatabaseSync;
const run = (sql: string, ...p: (string | number | null)[]) => db.prepare(sql).run(...p);
const one = <T>(sql: string, ...p: (string | number | null)[]) => db.prepare(sql).get(...p) as T;

beforeEach(() => {
  db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON;');
  for (const f of FICHIERS) db.exec(readFileSync(join(DIR, f), 'utf8'));
  // Données de TEST uniquement (base en mémoire, détruite après chaque test).
  run(`INSERT INTO drive_scans (id, space) VALUES ('scan-pro', 'pro'), ('scan-perso', 'perso')`);
  run(`INSERT INTO drive_files (id, space, drive_file_id, name, mime_type, is_folder, parent_drive_id, last_scan_id)
       VALUES ('f-pro', 'pro', 'g1', 'a.pdf', 'application/pdf', 0, 'dossier-x', 'scan-pro'),
              ('f-pro-2', 'pro', 'g2', 'a (1).pdf', 'application/pdf', 0, 'dossier-x', 'scan-pro'),
              ('f-perso', 'perso', 'g3', 'b.jpg', 'image/jpeg', 0, 'dossier-y', 'scan-perso'),
              ('d-protege', 'pro', 'dossier-protege', 'Contrats', 'application/vnd.google-apps.folder', 1, NULL, 'scan-pro'),
              ('f-dans-protege', 'pro', 'g4', 'contrat.pdf', 'application/pdf', 0, 'dossier-protege', 'scan-pro')`);
  run(`INSERT INTO protected_folders (id, space, drive_folder_id, label) VALUES ('p1', 'pro', 'dossier-protege', 'Contrats')`);
  run(`INSERT INTO operations_log (id, space, type, status) VALUES ('op-pro', 'pro', 'cleanup', 'proposed'), ('op-perso', 'perso', 'cleanup', 'proposed')`);
});

describe('Migrations', () => {
  it('s’appliquent toutes, dans l’ordre, sans erreur', () => {
    expect(FICHIERS[0]).toBe('0001_initial_schema.sql');
    const tables = db.prepare(`SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name`).all().map((r) => (r as { name: string }).name);
    for (const t of ['drive_accounts', 'oauth_tokens', 'protected_folders', 'operations_log', 'quarantine_items',
      'drive_scans', 'drive_files', 'duplicate_groups', 'duplicate_members', 'operation_items', 'audit_events', 'app_settings']) {
      expect(tables).toContain(t);
    }
  });

  it('n’insèrent aucune donnée', () => {
    const vierge = new DatabaseSync(':memory:');
    for (const f of FICHIERS) vierge.exec(readFileSync(join(DIR, f), 'utf8'));
    const tables = vierge.prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'`).all() as { name: string }[];
    for (const { name } of tables) {
      expect(vierge.prepare(`SELECT COUNT(*) AS n FROM "${name}"`).get()).toEqual({ n: 0 });
    }
  });
});

describe('Séparation PRO / PERSO', () => {
  it('refuse un espace inconnu', () => {
    expect(() => run(`INSERT INTO drive_scans (id, space) VALUES ('x', 'autre')`)).toThrow();
  });

  it('refuse un fichier PERSO rattaché à une analyse PRO', () => {
    expect(() => run(`INSERT INTO drive_files (id, space, drive_file_id, name, mime_type, last_scan_id)
                      VALUES ('x', 'perso', 'gx', 'x', 'text/plain', 'scan-pro')`)).toThrow(/FOREIGN KEY/);
  });

  it('refuse un groupe de doublons mélangeant PRO et PERSO', () => {
    run(`INSERT INTO duplicate_groups (id, space, method, fingerprint) VALUES ('dg', 'pro', 'md5', 'abc')`);
    run(`INSERT INTO duplicate_members (group_id, file_id, space) VALUES ('dg', 'f-pro', 'pro')`);
    expect(() => run(`INSERT INTO duplicate_members (group_id, file_id, space) VALUES ('dg', 'f-perso', 'perso')`)).toThrow(/FOREIGN KEY/);
    expect(() => run(`INSERT INTO duplicate_members (group_id, file_id, space) VALUES ('dg', 'f-perso', 'pro')`)).toThrow(/FOREIGN KEY/);
  });

  it('refuse un élément d’opération dans un autre espace que son opération', () => {
    expect(() => run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'perso', 'f-perso', 'quarantine')`))
      .toThrow(/même espace/);
  });

  it('interdit de changer l’espace d’une ligne', () => {
    expect(() => run(`UPDATE drive_files SET space = 'perso' WHERE id = 'f-perso'`)).not.toThrow(); // même valeur : rien ne change
    expect(() => run(`UPDATE drive_scans SET space = 'perso' WHERE id = 'scan-pro'`)).toThrow(/interdit/);
  });

  it('isole les paramètres par espace', () => {
    run(`INSERT INTO app_settings (scope, key, value) VALUES ('pro', 'archive.age_mois', '24'), ('perso', 'archive.age_mois', '36')`);
    expect(one<{ value: string }>(`SELECT value FROM app_settings WHERE scope = 'perso' AND key = 'archive.age_mois'`).value).toBe('36');
    expect(() => run(`INSERT INTO app_settings (scope, key, value) VALUES ('pro', 'Clé Invalide', '1')`)).toThrow();
    expect(() => run(`INSERT INTO app_settings (scope, key, value) VALUES ('pro', 'ok', 'pas du json')`)).toThrow();
  });
});

describe('Dossiers protégés', () => {
  it('refusent une action sur le dossier lui-même', () => {
    expect(() => run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'pro', 'd-protege', 'rename')`))
      .toThrow(/protégé/);
  });

  it('refusent une action sur un fichier qu’ils contiennent', () => {
    expect(() => run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'pro', 'f-dans-protege', 'quarantine')`))
      .toThrow(/protégé/);
  });

  it('refusent l’approbation si le dossier est protégé après la proposition', () => {
    run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'pro', 'f-pro', 'quarantine')`);
    run(`INSERT INTO protected_folders (id, space, drive_folder_id) VALUES ('p2', 'pro', 'dossier-x')`);
    expect(() => run(`UPDATE operation_items SET status = 'approved' WHERE id = 'i'`)).toThrow(/protégé/);
  });

  it('refusent la mise en quarantaine', () => {
    expect(() => run(`INSERT INTO quarantine_items (id, space, drive_file_id, original_name, original_parent_id)
                      VALUES ('q', 'pro', 'g4', 'contrat.pdf', 'dossier-protege')`)).toThrow(/protégé/);
  });

  it('ne bloquent pas un dossier du même nom dans l’autre espace', () => {
    run(`INSERT INTO quarantine_items (id, space, drive_file_id, original_name, original_parent_id)
         VALUES ('q', 'perso', 'g9', 'x.pdf', 'dossier-protege')`);
  });
});

describe('Opérations', () => {
  it('exigent une approbation avant d’être marquées exécutées', () => {
    run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'pro', 'f-pro', 'quarantine')`);
    expect(() => run(`UPDATE operation_items SET status = 'done' WHERE id = 'i'`)).toThrow(/non approuvée/);
    run(`UPDATE operation_items SET status = 'approved' WHERE id = 'i'`);
    run(`UPDATE operation_items SET status = 'done' WHERE id = 'i'`);
  });

  it('conservent l’état avant au format JSON', () => {
    expect(() => run(`INSERT INTO operation_items (id, operation_id, space, file_id, action, before_state) VALUES ('i', 'op-pro', 'pro', 'f-pro', 'rename', '{oups')`)).toThrow();
  });

  it('empêchent de supprimer un fichier encore référencé par l’historique', () => {
    run(`INSERT INTO operation_items (id, operation_id, space, file_id, action) VALUES ('i', 'op-pro', 'pro', 'f-pro', 'quarantine')`);
    expect(() => run(`DELETE FROM drive_files WHERE id = 'f-pro'`)).toThrow(/FOREIGN KEY/);
  });
});

describe('Doublons', () => {
  it('n’acceptent qu’un seul exemplaire à conserver par groupe', () => {
    run(`INSERT INTO duplicate_groups (id, space, method, fingerprint) VALUES ('dg', 'pro', 'md5', 'abc')`);
    run(`INSERT INTO duplicate_members (group_id, file_id, space, is_keeper) VALUES ('dg', 'f-pro', 'pro', 1)`);
    expect(() => run(`INSERT INTO duplicate_members (group_id, file_id, space, is_keeper) VALUES ('dg', 'f-pro-2', 'pro', 1)`)).toThrow(/UNIQUE/);
  });
});

describe('Journal d’audit', () => {
  it('accepte les ajouts mais refuse modification et suppression', () => {
    run(`INSERT INTO audit_events (scope, event_type, actor) VALUES ('pro', 'scan.completed', 'system')`);
    expect(() => run(`UPDATE audit_events SET event_type = 'x'`)).toThrow(/ne peut pas être modifié/);
    expect(() => run(`DELETE FROM audit_events`)).toThrow(/ne peut pas être effacé/);
  });
});
