---
name: observability
description: Estándares de logging estructurado, health checks, correlación de requests y error tracking en Promiedos-NBA BackEnd.
---

# 📡 Promiedos-NBA BackEnd — Observability

Directrices para diagnosticar el comportamiento de la API en local y producción con visibilidad clara y bajo ruido.

## 📏 Reglas Obligatorias

1. **Logger Centralizado (`src/utils/logger.ts`):** Usar `logger` (`info`, `warn`, `error`) en `src/app.ts`, `src/index.ts` y ciclo de vida. Evitar `console.log` dispersos en lógica de negocio.
2. **Formato Dual por Entorno:**
   - **Desarrollo (`NODE_ENV=development`):** Salida legible y concisa con `[ERROR] METHOD /path -> ErrorName: message` y ubicación exacta (`Ubicación: file:line`) extraída por `extractErrorLocation`, evitando JSONs gigantes ilegibles.
   - **Producción (`NODE_ENV=production`):** JSON estructurado en una línea con redacción automática de campos sensibles (`authorization`, `password`, `token`, `DATABASE_URL`).
   - **Test (`NODE_ENV=test`):** Silencioso para mantener limpia la salida de `bun test`.
3. **Correlación de Requests:** Generar `x-request-id` (`crypto.randomUUID()`) en `.onRequest` de `src/app.ts` y devolverlo en la respuesta HTTP para correlacionar logs entre FrontEnd y BackEnd.
4. **Health & Readiness:** Mantener `GET /health` liviano (liveness) y exponer `/health/ready` en Fase 11 verificando conectividad real a PostgreSQL (`SELECT 1`).
5. **Error Tracking Centralizado:** Capturar excepciones no controladas en `.onError(...)` global de `src/app.ts`, mapeando `AppError` a su `statusCode` y devolviendo `500` limpio en errores inesperados.

## ✅ Checklist de Verificación

- [ ] Logs estructurados con claves consistentes y sin datos sensibles.
- [ ] `GET /health` operativo y rápido.
