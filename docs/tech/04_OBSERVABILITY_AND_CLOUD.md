# 📡 Observabilidad e Infraestructura Cloud (BackEnd)

> **Documento:** `docs/tech/04_OBSERVABILITY_AND_CLOUD.md` · **Skill normativa:** [`.agent/skills/observability/SKILL.md`](../../.agent/skills/observability/SKILL.md)

---

## 1. Logging Estructurado (Pino)

Fastify v5 incorpora **Pino** como logger nativo (`Fastify({ logger: true })` en `src/index.ts`):
- **Salida JSON estructurada** en producción para ingestión directa por plataformas cloud (Railway, Render, Fly.io, Datadog/Loki).
- **Correlación automática:** Cada request genera un `reqId` trazable desde la entrada hasta el error o respuesta.
- **Redacción obligatoria (Fase 4):** Excluir cabeceras `authorization`, `cookie` y tokens internos mediante la opción `redact` de Pino.
- **Regla de código:** Prohibido `console.log`; usar siempre `request.log` o `app.log`.

---

## 2. Health Checks y Probes

| Endpoint | Tipo | Estado | Comportamiento |
|---|---|---|---|
| `GET /health` | Liveness | ✅ Implementado (`src/index.ts`) | Responde `{ "status": "ok" }` sin dependencias externas. Confirma que el event loop está vivo. |
| `GET /health/ready` | Readiness | ⬜ Planificado (Fase 4) | Ejecuta `SELECT 1` contra PostgreSQL. Devuelve `200` si la DB responde o `503 Service Unavailable` si falla. |

---

## 3. Error Tracking (Planificado — Fase 4)

- Integración de **Sentry (`@sentry/node`)** condicionada a la presencia de `SENTRY_DSN` en producción.
- Captura centralizada desde `app.setErrorHandler(...)` únicamente para errores `5xx` (evitar ruido de `400`/`404` esperados).
- Etiquetas útiles: `environment` (`NODE_ENV`), `release` (SHA de commit) y `reqId`.

---

## 4. Arquitectura Cloud Objetivo (Fase 4)

```mermaid
flowchart LR
    Browser["Usuario"] --> FE["FrontEnd (Vercel / Cloudflare / Netlify)\nHTTPS"]
    FE -- "HTTPS REST + CORS" --> BE["BackEnd (Railway / Render / Fly.io)\nNode 22 + Fastify v5"]
    BE -- "TLS (sslmode=require)" --> DB[("PostgreSQL Gestionado\nNeon / Supabase")]
    BE -. "Errores 5xx" .-> SENTRY["Sentry"]
```

### Criterios de Elección de Infraestructura
- **Compute BackEnd:** Plataforma PaaS con soporte nativo Node.js 22, despliegue automático desde GitHub, health check en `/health`, variables secretas y reinicio sin downtime (Railway, Render o Fly.io).
- **Base de Datos:** PostgreSQL gestionado con backups automáticos, SSL obligatorio y rama/instancia separada para staging/test (Neon o Supabase).
- **Observabilidad de Plataforma:** Alertas de caída sobre `/health` y consumo de CPU/memoria.
