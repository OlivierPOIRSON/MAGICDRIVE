# MAGICDRIVE

> La magie d’un Drive parfaitement organisé !

Application web de gestion intelligente de deux espaces Google Drive : **Drive PRO** et **Drive PERSO**.

**État : phase 0 (initialisation technique).** Aucun Drive n’est connecté, aucune opération
(suppression, déplacement, renommage) n’est possible. Les chiffres du tableau de bord sont ceux
de la maquette officielle et sont signalés comme données d’exemple à l’écran.

## Démarrage rapide

Prérequis : **Node.js 22+** et **npm 10+**. Aucun compte Cloudflare ni Google n’est nécessaire en local.

```bash
npm install                 # installe tout le monorepo
npm run db:migrate:local    # crée la base D1 locale (SQLite dans apps/api/.wrangler/)

# Terminal 1 : API (http://localhost:8787)
npm run dev:api

# Terminal 2 : frontend (http://localhost:5173)
npm run dev:web
```

Ouvrir http://localhost:5173 : en bas de l’écran, « API : connectée » confirme que le frontend
dialogue avec l’API via l’endpoint de test `GET /api/health`.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev:web` | Frontend Vite en local |
| `npm run dev:api` | Worker Cloudflare en local (wrangler dev, D1 local) |
| `npm run db:migrate:local` | Applique les migrations D1 sur la base locale |
| `npm run typecheck` | Vérification TypeScript de tous les paquets |
| `npm test` | Tests unitaires (shared, api, web) |
| `npm run test:smoke` | Test de démarrage : lance API + frontend et vérifie leur dialogue |
| `npm run build` | Build de production du frontend (`apps/web/dist`) |

## Documentation

- [Installation et lancement détaillés](docs/installation.md)
- [Architecture](docs/architecture.md)
- [Décisions techniques](docs/decisions.md)
- [Fidélité à la maquette](docs/maquette.md)
- [Rapport de fin de phase 0](docs/rapport-phase-0.md)
