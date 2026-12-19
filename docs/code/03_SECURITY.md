# 🔐 Seguridad del BackEnd — Promiedos NBA

> **Documento:** `docs/code/03_SECURITY.md` · **Skill normativa:** [`.agent/skills/security/SKILL.md`](../../.agent/skills/security/SKILL.md)

---

## 1. Modelo de Amenazas y Perfil de Exposición

En el MVP (Fases 0–4), `Promiedos-NBA-BackEnd` expone una **API REST pública de solo lectura** consumida por `Promiedos-NBA-FrontEnd`. Los principales riesgos a mitigar son:
1. **Abuso / Scraping masivo / DoS de aplicación** sobre endpoints costosos de estadísticas o partidos en vivo.
2. **Inyección SQL o manipulación de parámetros** en query strings (`date`, `metric`, `id`, paginación).
3. **Mala configuración de CORS** permitiendo consumo no autorizado desde orígenes arbitrarios en producción.
4. **Fuga de secretos** (`DATABASE_URL`, tokens de proveedores externos NBA, DSNs) en código fuente, git o logs.
5. **Exposición de detalles internos** (stack traces, mensajes crudos de PostgreSQL) en respuestas de error.

---

## 2. Controles de Seguridad (Actual vs Planificado)

| Control | Estado Actual (Fase 0) | Objetivo Productivo (Fases 1–4) |
|---|---|---|
| **CORS (`@fastify/cors`)** | Registrado en `src/index.ts` con `process.env.CORS_ORIGIN ?? '*'`. | En `NODE_ENV=production`, exigir `CORS_ORIGIN` explícito (lista blanca de dominios FrontEnd) y fallar el arranque si falta o es `*`. |
| **Validación de Entrada** | Sin endpoints de dominio aún. | JSON Schema nativo de Fastify (AJV) en cada ruta para `params`, `querystring` y `body`; rechazar tipos/rangos inválidos con `400`. |
| **Protección SQL Injection** | Drizzle ORM parametrizado (`postgres-js`). | Mantener 100% consultas parametrizadas; prohibida cualquier concatenación manual de SQL. |
| **Headers OWASP (`@fastify/helmet`)** | Pendiente (Fase 4). | Activar cabeceras seguras (`X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`). |
| **Rate Limiting (`@fastify/rate-limit`)** | Pendiente (Fase 4). | Límite por IP (ej.: `100 req/min` general y límites diferenciados en búsquedas pesadas) devolviendo `429 Too Many Requests` + `Retry-After`. |
| **Autenticación / RBAC** | Out of scope para usuarios finales. | Si se exponen endpoints internos de ingesta/sync en Fase 3, protegerlos con token de servicio dedicado (`X-Internal-Token` validado con comparación en tiempo constante) o ejecutarlos como jobs fuera de la red pública. |
| **Anti-Bot / Feature Gates** | No aplica en Fase 0. | Rate limiting + protección en edge/reverse proxy (Cloudflare/plataforma cloud) y flags por variables de entorno (`ENABLE_LIVE_SYNC`, etc.) para habilitar integraciones de forma controlada. |

---

## 3. Gestión de Secretos y Variables de Entorno

- `.env` y todas las variantes `.env.*.local` están excluidas en `.gitignore`.
- Las credenciales productivas se inyectan únicamente mediante el gestor de secretos de la plataforma cloud (Railway, Render, Fly.io, etc.).
- El logger Pino debe configurarse (Fase 4) con `redact: ['req.headers.authorization', 'req.headers.cookie', 'req.headers["x-internal-token"]']` para evitar filtración accidental en logs centralizados.
- Las conexiones a PostgreSQL en producción deben requerir TLS (`sslmode=require`).

---

## 4. Manejo Seguro de Errores y Auditoría

- **Error Handler Global (Fase 1/4):** Mapear errores esperados de dominio a códigos HTTP semánticos (`400`, `404`, `429`) y responder con `{ statusCode: 500, error: 'Internal Server Error', message: 'Unexpected error' }` ante fallos no controlados en producción, registrando el detalle completo únicamente en logs internos Pino / Sentry.
- **Auditoría de Dependencias:** Ejecutar `pnpm audit` periódicamente y en CI para bloquear merges con vulnerabilidades `high` o `critical`.
