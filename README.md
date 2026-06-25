# PRUserDashboard

Isolated **User Dashboard API** for the Procurement Resource platform.

- **Stack:** Fastify 5 + TypeScript (tsx) + Zod + ioredis
- **Runs as:** its own process on its own port (default `4000`)
- **Database:** reuses the main project's Sequelize models **read-only** — it does
  not modify them and does not change the existing Express app in any way.

## Why a separate submodule?
This service is a git submodule of `procurementResourceApi`. The parent Express
app (port 3000) and this dashboard (port 4000) are independent processes that
share the same database. Nothing here is imported by the Express app, so it has
**zero impact** on the existing project.

## Run
```bash
npm install
cp .env.example .env   # adjust DASHBOARD_PORT / REDIS_URL if needed
npm run dev            # http://localhost:4000
```

## How model reuse works
`src/lib/models.ts` loads the parent project's `.env`, then requires the existing
CommonJS Sequelize models (`<parent>/server/models`). This opens a second DB
connection pool — expected and harmless. Treat the parent models as read-only:
never edit them from here. New tables → add new model files in the parent.

## Endpoints
- `GET /health` — liveness check
- `GET /dashboard/profile/:registrationId` — user profile (zod-validated, Redis-cached)
