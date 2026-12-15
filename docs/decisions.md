# Décisions techniques

Format : décision, raison, alternatives écartées. Dates en heure de Paris.

## D-001 · Monorepo avec workspaces npm (15/12/2026)
- **Raison** : structure demandée (`apps/`, `packages/`, `docs/`, `tests/`) sans outil supplémentaire.
- **Écarté** : pnpm, Turborepo, Nx (utiles plus tard si le dépôt grossit, superflus aujourd’hui).

## D-002 · Routage par hash (15/12/2026)
- **Raison** : GitHub Pages ne réécrit pas les URL ; `/#/analyse` évite les 404 au rafraîchissement.
- **Écarté** : routage par historique + astuce `404.html` (plus fragile).

## D-003 · Worker sans framework HTTP (15/12/2026)
- **Raison** : une seule route publique en phase 0 ; zéro dépendance d’exécution = surface d’attaque minimale.
- **À réévaluer** en phase 1 : Hono (léger, typé) si le nombre de routes le justifie.

## D-004 · Pas de KV (15/12/2026)
- **Raison** : D1 couvre tous les besoins identifiés. KV sera ajouté seulement si un besoin réel
  apparaît (ex. cache de quotas Google, limitation de débit).

## D-005 · Sessions par jeton Bearer plutôt que cookie (orientation, à confirmer en phase 1)
- **Raison** : le site (`*.github.io`) et l’API (`*.workers.dev`) sont sur des domaines différents ;
  les navigateurs bloquent de plus en plus les cookies tiers. Un jeton de session court, signé
  côté serveur et envoyé en `Authorization: Bearer`, fonctionne partout.
- **Alternative** : domaine personnalisé commun aux deux (cookie `SameSite=Strict` possible).

## D-006 · Refresh tokens Google chiffrés dans D1 (orientation)
- **Raison** : jamais de jeton en clair au repos ; clé `TOKEN_ENCRYPTION_KEY` stockée comme secret Worker.

## D-007 · Tests (15/12/2026)
- **Unitaires** : Vitest 5 (web en jsdom, API en Node en appelant directement le handler du Worker).
- **Démarrage** : `tests/smoke/smoke.mjs` lance réellement `wrangler dev` + `vite` et vérifie le dialogue.
- **Écarté** : `@cloudflare/vitest-pool-workers` (exige Vitest 4, incompatible avec Vitest 5 au 15/12/2026).

## D-008 · Reproduction de la maquette en HTML/CSS/SVG (15/12/2026)
- **Raison** : demande explicite d’Olivier (« trait pour trait ») et interdiction d’utiliser la maquette
  comme image de fond. Toute l’interface (cartes, boutons, graphiques, navigation, textes) est codée.
- **Exception assumée** : la grenouille magicienne, la photo de profil et trois touffes de feuillage
  sont des **illustrations** extraites de la maquette (impossible à dessiner en CSS). Voir `maquette.md`.

## D-009 · Versions des dépendances (vérifiées le 15/12/2026 sur npm)
| Paquet | Version |
| --- | --- |
| react / react-dom | 19.3.1 |
| react-router-dom | 7.18.7 |
| vite | 8.4.4 |
| @vitejs/plugin-react | 6.3.1 |
| typescript | 7.0.2 |
| vitest | 5.1.2 |
| wrangler | 4.173.1 |
| @fontsource/roboto-condensed, @fontsource/montserrat | polices auto-hébergées (pas d’appel à Google Fonts) |

Le fichier `package-lock.json` fige l’arbre complet. `npm audit` : 0 vulnérabilité à l’installation.

## D-010 · Séparation PRO / PERSO garantie par la base (15/12/2026)
- **Raison** : ne pas dépendre uniquement du code. Clés étrangères composites `(id, space)`,
  déclencheurs « même espace » et espace immuable : une erreur de programmation ne peut pas mélanger les espaces.
- **Contrainte respectée** : les tables de la migration 0001 (dont les protections) ne sont pas modifiées.

## D-011 · Garde-fous en base, contrôle complet dans l'API (15/12/2026)
- **Raison** : les déclencheurs SQLite ne peuvent pas parcourir une arborescence. La base bloque le dossier
  protégé et son contenu direct ; l'API vérifiera toute la chaîne des parents. Double protection.

## D-012 · Journal d'audit inviolable (15/12/2026)
- **Raison** : l'historique doit faire foi. `audit_events` refuse UPDATE et DELETE par déclencheur.
