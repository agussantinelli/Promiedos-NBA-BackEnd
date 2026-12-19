---
name: observability
description: Estándares de logging estructurado con Pino, health checks, correlación de requests y error tracking en Promiedos-NBA BackEnd.
---

# 📡 Promiedos-NBA BackEnd — Observability

Directrices para diagnosticar el comportamiento de la API en local y producción con visibilidad clara y bajo ruido.

## 📏 Reglas Obligatorias

1. **Pino Nativo de Fastify:** Usar siempre `request.log` (en handlers) o `app.log` (en arranque/lifecycle). Prohibido usar `console.log` o `console.error` en código productivo.
2. **Logging Estructurado:** Pasar contexto como primer objeto (`request.log.info({ gameId }, 'Fetching game detail')`), nunca concatenar objetos en strings.
3. **Niveles Semánticos:** `debug` para diagnóstico local, `info` para eventos de ciclo de vida y requests, `warn` para degradaciones recuperables (ej.: reintento de proveedor externo), `error` para fallos inesperados.
4. **Health & Readiness:** Mantener `GET /health` liviano (liveness) y, a partir de Fase 4, exponer `/health/ready` verificando conectividad real a PostgreSQL (`SELECT 1`).
5. **Error Tracking (Fase 4):** Centralizar excepciones no controladas en el `setErrorHandler` global de Fastify con captura hacia Sentry (cuando `SENTRY_DSN` esté configurado).

## ✅ Checklist de Verificación

- [ ] Cero usos de `console.log` en `src/`.
- [ ] Logs estructurados con claves consistentes y sin datos sensibles.
- [ ] `GET /health` operativo y rápido.
