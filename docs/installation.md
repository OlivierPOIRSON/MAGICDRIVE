# Installation et lancement

## 1. Prérequis

| Outil | Version | Vérifier |
| --- | --- | --- |
| Node.js | 22 ou plus (voir `.nvmrc`) | `node -v` |
| npm | 10 ou plus | `npm -v` |
| Git | toute version récente | `git --version` |

Wrangler (CLI Cloudflare) est installé localement par `npm install` : rien à installer globalement.

## 2. Installation

```bash
git clone <url-du-dépôt> magicdrive
cd magicdrive
npm install
```

## 3. Variables d’environnement

### API (`apps/api`)

- Les valeurs non secrètes sont dans `apps/api/wrangler.toml` (`[vars]`).
- Les valeurs locales et secrètes vont dans `apps/api/.dev.vars` (ignoré par Git).
  Ce fichier est **créé automatiquement** depuis `.dev.vars.example` au premier `npm run dev:api`.
- En phase 0, seule `ALLOWED_ORIGINS=http://localhost:5173` est utile.

### Frontend (`apps/web`)

- Modèle : `apps/web/.env.example`. Pour personnaliser, le copier en `apps/web/.env.local`.
- Toutes les variables `VITE_*` sont **publiques** (elles finissent dans le JavaScript livré) :
  jamais de secret ici.
- Par défaut, le frontend appelle l’API sur `http://localhost:8787`.

## 4. Base de données locale

```bash
npm run db:migrate:local
```

Crée la base D1 locale (SQLite dans `apps/api/.wrangler/state/`, ignoré par Git) avec le schéma initial.
Aucune donnée n’y est insérée.

## 5. Lancement

Deux terminaux, depuis la racine :

```bash
npm run dev:api   # http://localhost:8787  (test : http://localhost:8787/api/health)
npm run dev:web   # http://localhost:5173
```

Le badge en bas de l’écran indique « API : connectée » si le frontend joint l’API,
« API : injoignable » sinon.

## 6. Vérifications

```bash
npm run typecheck
npm test
npm run test:smoke   # démarre API + frontend, vérifie health, D1, CORS et auth, puis arrête tout
```

## 7. Publication (préparée, non réalisée en phase 0)

### Frontend sur GitHub Pages

1. Pousser le dépôt sur GitHub (branche `main`).
2. *Settings > Pages > Source* : **GitHub Actions**.
3. *Settings > Secrets and variables > Actions > Variables* : créer `API_BASE_URL`
   (URL publique du Worker).
4. Le workflow `.github/workflows/deploy-pages.yml` construit le site avec
   `VITE_BASE_PATH=/<nom-du-dépôt>/` et le publie.

Le routage par hash (`/#/analyse`) évite les erreurs 404 au rafraîchissement.

### API sur Cloudflare Workers

```bash
cd apps/api
npx wrangler login
npx wrangler d1 create magicdrive          # reporter l'ID obtenu dans wrangler.toml
npx wrangler d1 migrations apply magicdrive --remote
npx wrangler deploy
```

Puis ajuster `ALLOWED_ORIGINS` dans `wrangler.toml` avec l’origine exacte du site
(`https://<utilisateur>.github.io`, sans chemin).

## Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| « API : injoignable » | API non démarrée | lancer `npm run dev:api` |
| Erreur 403 `origin_not_allowed` | origine absente de `ALLOWED_ORIGINS` | vérifier `apps/api/.dev.vars` |
| `database: "unavailable"` dans /api/health | base locale absente | `npm run db:migrate:local` |
| Port 5173 ou 8787 occupé | autre serveur déjà lancé | arrêter l’autre processus |
