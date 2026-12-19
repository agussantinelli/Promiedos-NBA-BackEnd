# 📡 Observabilidad e Infraestructura Cloud (BackEnd)

> **Documento:** `docs/tech/06_OBSERVABILITY_AND_CLOUD.md` · **Skill normativa:** [`.agent/skills/observability/SKILL.md`](../../.agent/skills/observability/SKILL.md)

---

## 1. Logging Estructurado

- **Fase 0:** Logs de arranque en `src/index.ts` indicando host y puerto activo.
- **Fases 1–4:** Incorporar logger estructurado JSON (`pino` o `@bogeychan/elysia-logger`) enganchado al lifecycle de Elysia (`onRequest`, `onAfterResponse`, `onError`) para ingestión directa en plataformas cloud.
- **Redacción obligatoria (Fase 4):** Excluir cabeceras `authorization`, `cookie` y tokens internos de los logs.

---

## 2. Health Checks y Probes

| Endpoint | Tipo | Estado | Comportamiento |
|---|---|---|---|
| `GET /health` | Liveness | ✅ Implementado (`src/index.ts`) | Responde `{ "status": "ok" }` sin dependencias externas. Confirma que el proceso Bun está vivo. |
| `GET /health/ready` | Readiness | ⬜ Planificado (Fase 4) | Ejecuta `SELECT 1` contra PostgreSQL. Devuelve `200` si la DB responde o `503 Service Unavailable` si falla. |

---

## 3. Error Tracking (Planificado — Fase 4)

- Integración de **Sentry (`@sentry/bun`)** condicionada a la presencia de `SENTRY_DSN` en producción.
- Captura centralizada desde `.onError(...)` global de Elysia únicamente para errores `5xx` (evitar ruido de `400`/`404`/`422` esperados).

---

## 4. Arquitectura Cloud Objetivo (Fase 4)

```mermaid
flowchart LR
    Browser["Usuario"] --> FE["FrontEnd (Vercel / Cloudflare / Netlify)\nHTTPS"]
    FE -- "HTTPS REST + CORS" --> BE["BackEnd (Railway / Render / Fly.io)\nBun (oven/bun) + Elysia"]
    BE -- "TLS (sslmode=require)" --> DB[("PostgreSQL Gestionado\nNeon / Supabase")]
    BE -. "Errores 5xx" .-> SENTRY["Sentry"]
```

### Criterios de Elección de Infraestructura
- **Compute BackEnd:** Plataforma PaaS con soporte Docker (`oven/bun` imagen oficial) o buildpack Bun, despliegue automático desde GitHub, health check en `/health` y reinicio sin downtime (Railway, Render o Fly.io).
- **Base de Datos:** PostgreSQL gestionado con backups automáticos, SSL obligatorio y rama/instancia separada para staging/test (Neon o Supabase).
