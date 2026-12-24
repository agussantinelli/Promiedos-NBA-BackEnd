# 📡 Observabilidad e Infraestructura Cloud (BackEnd)

> **Documento:** `docs/tech/06_OBSERVABILITY_AND_CLOUD.md` · **Skill normativa:** [`.agent/skills/observability/SKILL.md`](../../.agent/skills/observability/SKILL.md)

---

## 1. Logging Estructurado (`src/utils/logger.ts` — Fase 14 ✅)

- **Desarrollo:** Salida legible en una línea (`[HH:MM:SS] LEVEL message (...)`) con ubicación exacta (`extractLocation`).
- **Producción:** JSON estructurado en una línea enganchado a `src/app.ts` (`requestId`, `method`, `path`, `statusCode`, `durationMs`) para ingestión directa en **Railway Logs**.
- **Redacción automática:** Oculta (`[REDACTED]`) `password`, `authorization`, `cookie`, `set-cookie`, `databaseurl`, `token`, `secret`, `sentrydsn` y `dsn`.

---

## 2. Health Checks y Readiness (`src/app.ts` — Fase 14 ✅)

| Endpoint | Tipo | Estado | Comportamiento |
|---|---|---|---|
| `GET /health` | Liveness | ✅ Activo | Responde `{ "status": "ok" }` sin dependencias externas. Confirma que el proceso Bun está vivo. |
| `GET /health/ready` | Readiness | ✅ Activo | Ejecuta `SELECT 1` contra PostgreSQL (`checkDatabaseReady()`). Devuelve `200` (`{ "status": "ready", "database": "up" }`) o `503` (`not_ready`). |

---

## 3. Error Tracking (`@sentry/bun` — Fase 14 ✅)

- Integración de **`@sentry/bun`** en [`src/utils/sentry.ts`](../../src/utils/sentry.ts) condicionada a la presencia de `SENTRY_DSN` en producción.
- Captura centralizada desde `.onError(...)` en `src/app.ts` únicamente para errores `5xx` (excluyendo `AppError` 4xx, `VALIDATION` y `NOT_FOUND`).

---

## 4. Arquitectura Cloud Elegida (Fase 16)

```mermaid
flowchart LR
    Browser["Usuario"] --> FE["FrontEnd (Cloudflare Pages)\n@sveltejs/adapter-cloudflare · HTTPS"]
    FE -- "HTTPS REST + CORS" --> BE["BackEnd (Railway)\nBun (oven/bun) + Elysia"]
    BE -- "TLS (sslmode=require)" --> DB[("PostgreSQL Gestionado\nRailway / Neon / Supabase")]
    BE -. "Errores 5xx" .-> SENTRY["Sentry"]
```

### Decisiones de Infraestructura
- **Compute BackEnd:** **Railway** (plataforma elegida) con runtime Bun (`oven/bun`), deploys automáticos desde GitHub, health check en `/health/ready` y rollback en 1 clic.
- **FrontEnd:** **Cloudflare Pages** (`@sveltejs/adapter-cloudflare`).
- **Base de Datos:** PostgreSQL gestionado con backups automáticos, SSL obligatorio y conexión directa para `bun run db:migrate`.
