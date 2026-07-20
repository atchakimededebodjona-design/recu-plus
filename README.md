# Reçu+

**Reçu+** est une plateforme de **facturation et de reçus** : créez des factures avec
lignes détaillées, suivez les paiements et éditez des reçus. C'est un **produit compagnon
de l'écosystème SHALOM** — ses factures ont vocation à alimenter le portefeuille SHALOM
(source de transaction `invoice` du module wallet).

Monorepo **npm workspaces** :

```
recu-plus/
├── apps/
│   ├── api/   → API REST  (Express 5 + PostgreSQL)
│   └── web/   → Front web (Next.js 16 + React 19)
├── package.json          (workspaces + scripts globaux)
└── README.md
```

## Stack

| Côté      | Techno                                                                 |
|-----------|------------------------------------------------------------------------|
| API       | Node.js, Express 5, PostgreSQL (`pg`), JWT + bcrypt, express-validator, Swagger, Jest |
| Web       | Next.js 16 (App Router), React 19, axios, js-cookie, lucide-react      |

Les conventions reprennent celles de `shalom-backend` (modules `routes`/`controller`/`service`/`validator`,
réponses `{ success, data }`, soft delete via `deleted_at`, migrations SQL numérotées) et de
`shalom-frontend` (couche `services/` sur axios, tokens JWT en cookies, alias `@/*` → `src/*`).

## Prérequis

- **Node.js ≥ 20** (testé avec Node 24)
- **PostgreSQL** en local (ou un projet Supabase)

## Installation

```bash
# À la racine du monorepo — installe les deux apps d'un coup (workspaces)
npm install
```

## Configuration

```bash
# API
cp apps/api/.env.example apps/api/.env
#   → renseignez DATABASE_URL et les secrets JWT

# Web
cp apps/web/.env.example apps/web/.env.local
#   → NEXT_PUBLIC_API_URL par défaut : http://localhost:4000/api/v1
```

> Sous Windows PowerShell : `Copy-Item apps/api/.env.example apps/api/.env`

### Base de données locale

```bash
# Créez la base (exemple)
createdb recu_plus

# Jouez les migrations
npm run migrate
```

## Lancer en développement

Dans **deux terminaux** :

```bash
npm run dev:api   # API  → http://localhost:4000  (Swagger : /api-docs)
npm run dev:web   # Web  → http://localhost:3000
```

> ⚠️ Gardez le web sur le **port 3000** (ou 5173) : ces origines sont autorisées par
> le CORS de l'API (`CORS_ORIGINS`). Sinon les appels authentifiés échouent.

## Scripts (racine)

| Script              | Effet                                             |
|---------------------|---------------------------------------------------|
| `npm run dev:api`   | API en watch (nodemon)                            |
| `npm run dev:web`   | Front Next.js en dev                              |
| `npm run build:web` | Build de production du front                      |
| `npm run start:api` | API en production                                 |
| `npm run migrate`   | Applique les migrations SQL en attente            |
| `npm test`          | Tests de l'API (Jest)                             |

## API — aperçu des routes (`/api/v1`)

| Domaine    | Routes principales                                                        |
|------------|---------------------------------------------------------------------------|
| `auth`     | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`           |
| `clients`  | `GET/POST /clients`, `GET/PATCH/DELETE /clients/:id`                       |
| `invoices` | `GET/POST /invoices`, `GET/PATCH/DELETE /invoices/:id`, `GET /invoices/overview` |
| reçus      | `GET/POST /invoices/:id/payments`                                          |

Documentation interactive complète : **`http://localhost:4000/api-docs`** (Swagger).

## Notes

- Les **totaux de facture** (sous-total, taxe, total) sont toujours calculés **côté serveur**.
- L'enregistrement d'un paiement se fait **sous verrou** (`SELECT … FOR UPDATE`) et met à jour
  automatiquement `amount_paid` et le statut (`partially_paid` / `paid`).
- L'intégration réelle avec le portefeuille SHALOM n'est **pas encore branchée** (prévue).
