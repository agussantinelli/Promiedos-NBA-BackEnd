---
name: observability
description: Estándares de logging estructurado, health checks, correlación de requests y error tracking en Promiedos-NBA BackEnd.
---

# 📡 Promiedos-NBA BackEnd — Observability

Directrices para diagnosticar el comportamiento de la API en local y producción con visibilidad clara y bajo ruido.

## 📏 Reglas Obligatorias

1. **Logging Estructurado (Fase 1+):** Usar un logger estructurado JSON (`pino` o `@bogeychan/elysia-logger`) en handlers y lifecycle. Evitar `console.log` dispersos en lógica de negocio.
2. **Contexto Estructurado:** Pasar metadata como objeto (`logger.info({ gameId }, 'Fetching game detail')`), nunca concatenar objetos en strings.
3. **Niveles Semánticos:** `debug` para diagnóstico local, `info` para ciclo de vida y requests, `warn` para degradaciones recuperables (ej.: reintento de proveedor externo), `error` para fallos inesperados.
4. **Health & Readiness:** Mantener `GET /health` liviano (liveness) y, a partir de Fase 4, exponer `/health/ready` verificando conectividad real a PostgreSQL (`SELECT 1`).
5. **Error Tracking (Fase 4):** Centralizar excepciones no controladas en `.onError(...)` global de Elysia con captura hacia Sentry (cuando `SENTRY_DSN` esté configurado).

## ✅ Checklist de Verificación

- [ ] Logs estructurados con claves consistentes y sin datos sensibles.
- [ ] `GET /health` operativo y rápido.
