# Reçu+ — notes pour les agents

Monorepo **npm workspaces** :

- `apps/api` — API REST **Express 5 + PostgreSQL** (mêmes conventions que `shalom-backend` :
  modules `routes`/`controller`/`service`/`validator`, réponses `{ success, data }`,
  soft delete via `deleted_at`, JWT + bcrypt, `express-validator`, migrations SQL numérotées).
- `apps/web` — front **Next.js 16 (App Router) + React 19** (mêmes conventions que
  `shalom-frontend` : couche `services/` sur `axios`, tokens en cookies, `@/*` → `src/*`).

> ⚠️ **Next.js modifié** : cette version peut différer de tes connaissances. En cas de doute,
> lis le guide correspondant dans `apps/web/node_modules/next/dist/docs/` avant d'écrire du code,
> et calque-toi sur `shalom-frontend` qui tourne déjà avec la même version.

Reçu+ est un **produit compagnon de SHALOM** : ses factures alimentent le portefeuille
SHALOM (source de transaction `invoice` dans le module wallet). L'intégration inter-produits
n'est pas encore branchée.
