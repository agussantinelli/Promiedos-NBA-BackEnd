# 🔐 Seguridad del BackEnd — Promiedos NBA

> **Documento:** `docs/code/03_SECURITY.md` · **Estado:** Fase 14 Completada · **Skill normativa:** [`.agent/skills/security/SKILL.md`](../../.agent/skills/security/SKILL.md)

---

## 1. ¿Qué es el Hardening OWASP y por qué lo aplicamos?

**OWASP** (*Open Worldwide Application Security Project*) es el estándar abierto de referencia mundial para la seguridad de aplicaciones web y APIs. Se denomina **Hardening OWASP** al proceso de **endurecer la superficie de exposición** de un servidor mediante controles preventivos y cabeceras HTTP defensivas para mitigar las vulnerabilidades más críticas del **OWASP Top 10** (*Security Misconfiguration*, *Injection*, *Broken Access Control*, *DoS/Abuso* y *Security Logging & Monitoring Failures*).

En `Promiedos-NBA-BackEnd` —que expone una **API REST pública de solo lectura** consumida por `Promiedos-NBA-FrontEnd`— los principales riesgos y cómo los neutraliza cada cabecera/control son:

| Cabecera / Mecanismo OWASP | Qué ataque o falla previene | Valor aplicado en `src/app.ts` |
|---|---|---|
| **`X-Content-Type-Options`** | *MIME Sniffing*: impide que el navegador reinterprete una respuesta JSON como HTML/JS ejecutable. | `nosniff` |
| **`X-Frame-Options`** | *Clickjacking*: prohíbe incrustar respuestas de la API dentro de `<iframe>` de terceros. | `DENY` |
| **`Strict-Transport-Security` (HSTS)** | *Downgrade / MitM*: obliga a los clientes a comunicarse únicamente por HTTPS durante 1 año. | `max-age=31536000; includeSubDomains` |
| **`Referrer-Policy`** | Fuga de rutas o parámetros en cabeceras `Referer` al navegar hacia sitios externos. | `strict-origin-when-cross-origin` |
| **Rate Limiting (`429`)** | Scraping agresivo, fuzzing de rutas y agotamiento de recursos (DoS de aplicación). | `120 req / 60s` por IP sobre `/api/*` (`RATE_LIMIT_*`) |
| **CORS Estricto** | Consumo no autorizado desde orígenes arbitrarios en navegador en producción. | Lista blanca exacta en `CORS_ORIGIN` |

---

## 2. Controles Implementados en el BackEnd

| Control | Implementación Real (Fases 0–14) | Archivo Clave |
|---|---|---|
| **CORS Estricto (`@elysiajs/cors`)** | En `NODE_ENV=production`, `validateProductionCorsOrigin()` exige lista blanca de URLs `http://`/`https://` válidas y falla al arranque si falta `CORS_ORIGIN` o contiene `*`. En `.onAfterHandle`, las respuestas SSR sin `Origin` usan únicamente orígenes permitidos. | [`src/utils/env.ts`](../../src/utils/env.ts), [`src/app.ts`](../../src/app.ts) |
| **Validación de Entrada (`TypeBox`)** | Los 7 plugins de dominio (`teams`, `games`, `players`, `standings`, `stats`, `news`, `history`) validan `params` y `query` con TypeBox (`t`), devolviendo `400 VALIDATION_ERROR` ante tipos o rangos inválidos. | `src/routes/*/index.ts` |
| **Protección SQL Injection** | 100% de consultas parametrizadas con **Kysely** sobre `postgres-js` exclusivamente en `src/repositories/` y `src/db/seeders/`. Prohibida toda concatenación SQL manual. | `src/repositories/*.ts` |
| **Cabeceras OWASP** | `applySecurityHeaders()` inyecta `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Strict-Transport-Security` en `.onAfterHandle(...)`, `.onError(...)` y cortes `429` en `.onRequest(...)`. | [`src/app.ts`](../../src/app.ts) |
| **Rate Limiting por IP** | `createRateLimiter()` + `resolveClientIp()` (`x-forwarded-for` / `x-real-ip`) se ejecuta en `.onRequest(...)` antes del router para `/api/*`, emitiendo `X-RateLimit-Limit`, `X-RateLimit-Remaining` y cortando con `429 TOO_MANY_REQUESTS` + `Retry-After`. | [`src/utils/rate-limiter.ts`](../../src/utils/rate-limiter.ts), [`src/app.ts`](../../src/app.ts) |
| **Feature Gates y Sync** | La sincronización automática en vivo se controla exclusivamente mediante `ENABLE_LIVE_SYNC` en `.env`, sin exponer endpoints públicos de escritura o mutación. | [`src/index.ts`](../../src/index.ts) |

---

## 3. Gestión de Secretos y Redacción en Logs

- `.env` y variantes locales están excluidas en `.gitignore`; [`env.ts`](../../src/utils/env.ts) centraliza la lectura y prohíbe fallbacks hardcodeados (`env-config`).
- Las credenciales productivas (`DATABASE_URL` con `sslmode=require`, `SENTRY_DSN`, etc.) se inyectan mediante el gestor de secretos de la plataforma cloud.
- [`src/utils/logger.ts`](../../src/utils/logger.ts) redacta automáticamente (`[REDACTED]`) las claves `password`, `authorization`, `cookie`, `set-cookie`, `databaseurl`, `token`, `secret`, `sentrydsn` y `dsn` antes de emitir logs JSON estructurados en producción.

---

## 4. Manejo Seguro de Errores, Readiness y Auditoría

- **Error Handler Global (`.onError`):**
  - Mapea `AppError` (`400`, `404`), `VALIDATION` (`400`) y `NOT_FOUND` (`404`) con `{ statusCode, error, message, requestId }`.
  - Ante errores `500`, en `NODE_ENV=production` responde únicamente `{ statusCode: 500, error: 'INTERNAL_SERVER_ERROR', message: 'Unexpected error', requestId }` (sin stack traces ni detalles de PostgreSQL) y reporta la excepción a `@sentry/bun` vía [`src/utils/sentry.ts`](../../src/utils/sentry.ts) si `SENTRY_DSN` está configurado.
- **Health & Readiness:** `GET /health` (liveness) y `GET /health/ready` (`SELECT 1` sobre PostgreSQL vía `checkDatabaseReady()`, devolviendo `200` o `503`).
- **Auditoría de Dependencias (`bun audit`):** Verificada con `0` vulnerabilidades en `152` paquetes analizados (`tests/integration/health.integration.spec.ts` cubre CORS, OWASP headers, `/health/ready` y `429`).
