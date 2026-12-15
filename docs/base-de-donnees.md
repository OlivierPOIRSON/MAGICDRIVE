# Base de données D1 : structure et fonctionnement

Base Cloudflare D1 `magicdrive-db`, binding **`DB`** (inchangé). Migrations dans `apps/api/migrations/`.

> **Statut : rien n’a été exécuté sur la base de production.** Les migrations ont été appliquées
> uniquement sur des bases locales jetables (tests). Leur application en production attend
> l’accord explicite d’Olivier.

## 1. Les migrations

| Fichier | Contenu | Touche une table existante ? |
| --- | --- | --- |
| `0001_initial_schema.sql` | comptes Google, jetons chiffrés, dossiers protégés, journal des opérations, quarantaine | **non modifié** |
| `0002_inventaire_drive.sql` | `drive_scans` (analyses), `drive_files` (métadonnées des fichiers et dossiers) | non |
| `0003_doublons.sql` | `duplicate_groups`, `duplicate_members` | non |
| `0004_operations_detaillees.sql` | `operation_items` (actions unitaires avec état avant/après) + garde-fous | ajoute 2 déclencheurs sur `quarantine_items` (nouvelles protections, aucune existante changée) |
| `0005_historique.sql` | `audit_events` : journal d’audit en ajout seul | non |
| `0006_parametres.sql` | `app_settings` : paramètres globaux, PRO ou PERSO | non |

**Aucune migration n’insère de donnée.** Un test le vérifie table par table.

Les nouvelles tables utilisent `CREATE TABLE` sans `IF NOT EXISTS` : si une table du même nom
existe déjà en production, la migration **échoue franchement** au lieu de cohabiter en silence
avec une structure différente.

## 2. Schéma

```
                      protected_folders (0001)          app_settings (scope, key)
                              │ garde-fous                audit_events (ajout seul)
                              ▼
drive_scans ◀── drive_files ◀── duplicate_members ──▶ duplicate_groups
 (id, space)     (id, space)          │                    (id, space)
                      ▲
                      │ (file_id, space)
operations_log ◀── operation_items         quarantine_items (0001)
     (0001)         état avant / après       ◀── garde-fous
```

| Table | Rôle | Clé de séparation |
| --- | --- | --- |
| `drive_scans` | une ligne par analyse : début, fin, statut, volumes vus | `space` |
| `drive_files` | **métadonnées** des fichiers et dossiers (nom, type, parent, taille, md5, dates). Jamais le contenu | `space` + identifiant Google unique par espace |
| `duplicate_groups` | un groupe de fichiers identiques (par md5 exact ou nom + taille), espace récupérable estimé | `space` |
| `duplicate_members` | fichiers d’un groupe, avec au plus **un** exemplaire « à conserver » | `space` |
| `operation_items` | chaque action prévue : quarantaine, restauration, déplacement, renommage, archivage | `space` |
| `audit_events` | historique complet et inviolable | `scope` : `pro`, `perso` ou `global` |
| `app_settings` | réglages (clé + valeur JSON) | `scope` : `pro`, `perso` ou `global` |

## 3. Séparation stricte PRO / PERSO

Trois verrous, du plus fort au plus souple :

1. **Clés étrangères composites `(id, space)`** : un fichier PERSO ne peut pas être rattaché à une
   analyse PRO, ni entrer dans un groupe de doublons PRO. La base le refuse physiquement.
   Conséquence : les doublons ne sont jamais cherchés entre les deux espaces.
2. **Déclencheurs « même espace »** là où une clé composite est impossible sans toucher aux tables
   existantes (élément d’opération ↔ `operations_log`, quarantaine ↔ opération).
3. **Espace définitif** : un déclencheur interdit de changer l’espace d’une ligne après sa création.

## 4. Garde-fous de sécurité inscrits dans la base

| Garde-fou | Effet |
| --- | --- |
| Dossier protégé visé | toute action ou mise en quarantaine sur le dossier lui-même est refusée |
| Élément directement dans un dossier protégé | refusé si le dossier protège ses sous-éléments (`include_children = 1`, valeur par défaut) |
| Dossier protégé **après** une proposition | l’approbation de l’action est refusée |
| Exécution sans approbation | impossible de passer une action à `done` si elle n’est pas `approved` |
| Historique | `audit_events` refuse toute modification et toute suppression |
| Fichier encore référencé par une opération | sa suppression de l’inventaire est refusée (l’historique reste cohérent) |
| Formats | espaces, statuts, actions limités à des listes fermées ; JSON validé ; clés de paramètres normalisées |

**Limite assumée** : SQLite ne permet pas de parcourir toute une arborescence dans un déclencheur.
La base bloque le dossier protégé et son contenu direct ; les sous-dossiers plus profonds seront
vérifiés par l’API, qui remontera toute la chaîne des parents avant chaque proposition.
Les deux protections se cumulent.

La base **n’exécute jamais rien sur Google Drive** : elle enregistre des propositions, des
validations et des résultats. Seule l’API agira, et seulement sur des actions approuvées.

## 5. Tests

`apps/api/test/schema.test.ts` applique toutes les migrations sur une base SQLite **en mémoire**
et vérifie 18 comportements (séparation, protections, approbation, audit, absence de données).
Les migrations ont aussi été appliquées avec succès par Wrangler sur une base D1 locale jetable.

```bash
npm test -w @magicdrive/api
```

## 6. Procédure d’application (à exécuter seulement avec l’accord d’Olivier)

### a) Vérification en lecture seule de la production

```bash
cd apps/api
npx wrangler d1 execute magicdrive-db --remote --command "SELECT name, type FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name"
npx wrangler d1 migrations list magicdrive-db --remote
```

Ces commandes ne modifient rien. Elles disent quelles tables existent déjà et quelles migrations
restent à appliquer. Si `0001` n’apparaît pas comme appliquée alors que ses tables existent,
il faudra décider ensemble avant d’aller plus loin.

### b) Point de restauration

D1 conserve automatiquement 30 jours d’historique (*Time Travel*). Noter l’instant avant application :

```bash
npx wrangler d1 time-travel info magicdrive-db
```

### c) Application

```bash
npx wrangler d1 migrations apply magicdrive-db --remote
```

Chaque fichier s’exécute dans une transaction : s’il échoue, il est annulé en entier.

### d) Retour arrière si besoin

```bash
npx wrangler d1 time-travel restore magicdrive-db --timestamp=<instant noté en b>
```
