# Architecture

## Vue d’ensemble

```
 Navigateur                          Cloudflare                       Google
┌──────────────────────┐  HTTPS   ┌────────────────────────┐  OAuth 2.0  ┌──────────────┐
│ apps/web             │ ───────▶ │ apps/api (Worker)      │ ──────────▶ │ Drive API    │
│ React + Vite         │  JSON    │ API REST               │  (phase ≥1) │ PRO / PERSO  │
│ GitHub Pages         │ ◀─────── │ CORS strict + auth     │             └──────────────┘
│ aucun secret         │          │ D1 (SQLite managé)     │
└──────────────────────┘          └────────────────────────┘
```

- **Le frontend ne parle jamais directement à Google.** Tout passe par l’API.
- **Les jetons Google restent côté serveur**, chiffrés dans D1 ; le navigateur ne les voit jamais.

## Arborescence

```
magicdrive/
├── apps/
│   ├── web/                    Frontend React + TypeScript + Vite
│   │   ├── public/             Fichiers statiques (favicon)
│   │   └── src/
│   │       ├── app/            Coque, routeur (hash), navigation
│   │       ├── assets/         Illustrations extraites de la maquette
│   │       ├── components/     Composants + leur CSS (un .css par composant)
│   │       ├── data/           maquette.ts : données d'EXEMPLE de la maquette
│   │       ├── lib/            Config publique, client API, positionnement
│   │       ├── pages/          Tableau de bord, pages de modules
│   │       ├── styles/         Jetons de design, base, responsive
│   │       └── test/           Configuration des tests
│   └── api/                    Backend Cloudflare Worker
│       ├── migrations/         Migrations D1 (SQL)
│       ├── scripts/            Outils de développement
│       ├── src/
│       │   ├── lib/            CORS, authentification, réponses HTTP
│       │   └── routes/         Endpoints (phase 0 : /api/health)
│       └── test/               Tests unitaires de l'API
├── packages/
│   └── shared/                 Types et constantes partagés web ↔ api
├── docs/                       Documentation
├── tests/
│   └── smoke/                  Test de démarrage de bout en bout
└── .github/workflows/          CI et déploiement GitHub Pages
```

Monorepo géré par les **workspaces npm** (aucun outil supplémentaire).

## Frontend (`apps/web`)

- **React 19 + TypeScript + Vite 8.**
- **Routage par hash** (`createHashRouter`) : compatible GitHub Pages, pas de 404 au rafraîchissement.
- **Chemin de base** : `VITE_BASE_PATH` (`/` en local, `/<dépôt>/` sur Pages), injecté par le workflow.
- **CSS structuré** : jetons (`styles/tokens.css`), base, responsive, puis un fichier CSS par composant.
- **Fidélité à la maquette** : la scène reproduit la maquette sur une base 1672 × 941. Chaque bloc
  est placé avec ses coordonnées de maquette (`at(x, y, w, h)`), et l’unité `--u` met le tout à
  l’échelle de la fenêtre. Sur mobile, chaque bloc garde son dessin et les blocs s’empilent.
- **Honnêteté des données** : les chiffres viennent de `src/data/maquette.ts`, explicitement
  marqués comme exemples, et un badge permanent l’indique à l’écran.

## Backend (`apps/api`)

- **Cloudflare Worker** sans framework (un petit routeur suffit en phase 0 : zéro dépendance d’exécution).
- **Endpoints phase 0** :
  - `GET /api/health` (public) : état de l’API et de D1.
  - toute autre route `/api/*` : **401** tant que les sessions n’existent pas.
- **CORS strict** : liste blanche `ALLOWED_ORIGINS`, correspondance exacte, joker `*` ignoré,
  requêtes et pré-vols d’origines inconnues refusés en 403.
- **En-têtes de sécurité** : `nosniff`, `no-referrer`, `X-Frame-Options: DENY`, `no-store`.
- **D1** : schéma initial préparé (voir ci-dessous). **KV** : non utilisé (aucun besoin justifié).

## Données (D1)

Détail complet, garde-fous et procédure d’application : [base-de-donnees.md](base-de-donnees.md).

### Schéma initial (0001)

| Table | Rôle |
| --- | --- |
| `drive_accounts` | Un compte Google par espace (`pro` / `perso`, unicité garantie) |
| `oauth_tokens` | Refresh token **chiffré** (AES-GCM, clé hors base) |
| `protected_folders` | Dossiers intouchables, par espace |
| `operations_log` | Historique des opérations (proposées, validées, faites…) |
| `quarantine_items` | Éléments mis en quarantaine, avec emplacement d’origine pour restauration |

Chaque table métier porte une colonne `space` contrainte à `pro` ou `perso` : c’est la base de la
**séparation PRO / PERSO**.

## Sécurité

| Exigence | Mise en œuvre |
| --- | --- |
| Aucun secret dans le frontend | Seules des variables `VITE_*` publiques ; aucun secret défini |
| Aucun jeton Google dans Git | `.gitignore` couvre `.env*`, `.dev.vars`, `client_secret*.json`, `token*.json`… |
| CORS limité au domaine de l’app | `ALLOWED_ORIGINS`, correspondance exacte, testé |
| Authentification des requêtes | Garde `authenticate()` sur toutes les routes non publiques (401 en phase 0) |
| Séparation PRO / PERSO | Colonne `space` contrainte dans chaque table |
| Dossiers intouchables | Table `protected_folders` prête |
| Aucune opération destructive | Aucune route d’écriture ; bouton « Lancer » informatif uniquement |
