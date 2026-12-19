# ☁️ Manual de Deploy en Producción — BackEnd

> **Documento:** `docs/guides/04_PRODUCTION_DEPLOY.md` · **Skill normativa:** [`.agent/skills/production-deploy/SKILL.md`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Arquitectura Productiva Objetivo

- **BackEnd API:** Servicio **Bun** (`oven/bun` imagen Docker o buildpack Bun) en PaaS (Railway, Render o Fly.io) ejecutando `dist/index.js`.
- **Base de Datos:** PostgreSQL gestionado (Neon o Supabase) con SSL obligatorio (`sslmode=require`).
- **Dominio y TLS:** HTTPS terminado por la plataforma cloud (ej.: `https://api.promiedos-nba.example.com`).

---

## 2. Paso a Paso del Setup Productivo

### Paso 1 — Provisionar PostgreSQL Gestionado
1. Crear la base `promiedos_nba` en Neon o Supabase (región cercana al compute del BackEnd).
2. Obtener la cadena de conexión con SSL habilitado (`DATABASE_URL`).
3. Confirmar backups automáticos activos.

### Paso 2 — Configurar Servicio del BackEnd en Plataforma Cloud
1. Conectar el repositorio `agussantinelli/Promiedos-NBA-BackEnd` (rama `main`) usando imagen `oven/bun`.
2. Definir comandos de build y arranque:
   - **Install command:** `bun install --frozen-lockfile`
   - **Build command:** `bun run build`
   - **Pre-deploy / Release command:** `bun run db:migrate`
   - **Start command:** `bun run start` (`bun run dist/index.js`)
3. Configurar Health Check HTTP apuntando a `GET /health` (en Fase 4 evaluar `/health/ready`).

### Paso 3 — Configurar Variables de Entorno Productivas
| Variable | Valor / Formato | Obligatoria |
|---|---|---|
| `NODE_ENV` | `production` | ✅ |
| `HOST` | `0.0.0.0` | ✅ |
| `PORT` | Inyectado por la plataforma (fallback `3000`) | ✅ |
| `DATABASE_URL` | `postgresql://user:pass@host/promiedos_nba?sslmode=require` | ✅ |
| `CORS_ORIGIN` | `https://<dominio-real-frontend>` (sin barra final, nunca `*`) | ✅ |
| `SENTRY_DSN` | DSN de Sentry del proyecto BackEnd *(Fase 4)* | Opcional |

### Paso 4 — Conectar Dominio y Verificar CORS con FrontEnd
1. Configurar registro DNS (`CNAME` / `A`) para el subdominio de API y verificar certificado TLS activo.
2. En `Promiedos-NBA-FrontEnd`, configurar `PUBLIC_API_URL=https://<dominio-real-api>`.
3. Verificar desde terminal:
   ```bash
   curl -i https://<dominio-real-api>/health
   curl -i -H "Origin: https://<dominio-real-frontend>" https://<dominio-real-api>/health
   ```
   Confirmar `HTTP/2 200` y header `access-control-allow-origin: https://<dominio-real-frontend>`.

---

## 3. Política de Rollback

1. Nunca aplicar migraciones destructivas (`DROP TABLE`/`DROP COLUMN`) en el mismo release que deja de leer el campo; usar *expand-and-contract*.
2. Ante regresión productiva, ejecutar rollback inmediato al deployment anterior desde la plataforma cloud y revisar logs siguiendo [`05_TROUBLESHOOTING_RUNBOOK.md`](./05_TROUBLESHOOTING_RUNBOOK.md).
