# ☁️ Manual de Deploy en Producción — BackEnd

> **Documento:** `docs/guides/04_PRODUCTION_DEPLOY.md` · **Skill normativa:** [`.agent/skills/production-deploy/SKILL.md`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Arquitectura Productiva Objetivo (Fase 16)

- **BackEnd API:** Desplegado en **Railway** (plataforma elegida) corriendo **Bun** (`oven/bun`) y ejecutando `dist/index.js`.
- **Base de Datos:** PostgreSQL gestionado (Railway PostgreSQL, Neon o Supabase) con SSL obligatorio (`sslmode=require`).
- **FrontEnd Web:** `Promiedos-NBA-FrontEnd` desplegado en **Cloudflare Pages** con `CORS_ORIGIN` autorizado exactamente en Railway.

---

## 2. Paso a Paso del Setup Productivo en Railway

### Paso 1 — Provisionar PostgreSQL Gestionado
1. Crear la base `promiedos_nba` en Railway PostgreSQL (o Neon/Supabase en región cercana al servicio de Railway).
2. Obtener la cadena de conexión con SSL habilitado (`DATABASE_URL`).
3. Confirmar backups automáticos activos.

### Paso 2 — Configurar Servicio del BackEnd en Railway
1. Conectar el repositorio `agussantinelli/Promiedos-NBA-BackEnd` (rama `main`) en Railway.
2. Definir comandos de build, release y arranque:
   - **Install command:** `bun install --frozen-lockfile`
   - **Build command:** `bun run build`
   - **Pre-deploy / Release command:** `bun run db:migrate`
   - **Start command:** `bun run start` (`bun run dist/index.js`)
3. En el bootstrap inicial de producción, ejecutar por única vez `bun run db:seed` y `bun run db:seed-history` (idempotentes).
4. Configurar el Healthcheck Path en Railway apuntando a **`GET /health/ready`** (o `GET /health` para liveness rápido).

### Paso 3 — Configurar Variables de Entorno en Railway
| Variable | Valor / Formato | Obligatoria |
|---|---|---|
| `NODE_ENV` | `production` | ✅ |
| `HOST` | `0.0.0.0` | ✅ |
| `PORT` | Inyectado automáticamente por Railway | ✅ |
| `DATABASE_URL` | `postgresql://user:pass@host/promiedos_nba?sslmode=require` | ✅ |
| `CORS_ORIGIN` | `https://<dominio-real-frontend>` (lista blanca exacta, nunca `*`) | ✅ |
| `RATE_LIMIT_MAX` / `RATE_LIMIT_WINDOW_MS` | `120` / `60000` | Opcional |
| `SENTRY_DSN` | DSN privado de Sentry BackEnd *(Fase 14 ✅)* | Opcional |
| `ENABLE_LIVE_SYNC` | `true` / `false` (+ URLs `NBA_*` de `.env.example`) | Opcional |

### Paso 4 — Dominio y Verificación CORS con Cloudflare Pages
1. Activar dominio público HTTPS en Railway (o dominio personalizado vía CNAME).
2. En **Cloudflare Pages** (`Promiedos-NBA-FrontEnd`), configurar `PUBLIC_API_URL=https://<dominio-real-api>`.
3. Verificar desde terminal:
   ```bash
   curl -i https://<dominio-real-api>/health/ready
   curl -i -H "Origin: https://<dominio-real-frontend>" https://<dominio-real-api>/health
   ```
   Confirmar `HTTP/2 200`, `{ "status": "ready", "database": "up" }` y header `access-control-allow-origin: https://<dominio-real-frontend>`.

---

## 3. Política de Rollback

1. Nunca aplicar migraciones destructivas (`DROP TABLE`/`DROP COLUMN`) en el mismo release que deja de leer el campo; usar *expand-and-contract*.
2. Ante regresión productiva, ejecutar rollback inmediato al deployment anterior desde el dashboard de **Railway** y revisar logs JSON / Sentry siguiendo [`05_TROUBLESHOOTING_RUNBOOK.md`](./05_TROUBLESHOOTING_RUNBOOK.md).
