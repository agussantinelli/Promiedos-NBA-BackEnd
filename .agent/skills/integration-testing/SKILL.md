---
name: integration-testing
description: Reglas para tests de integración HTTP con app.handle(new Request(...)) de Elysia y PostgreSQL de prueba en Promiedos-NBA BackEnd.
---

# 🔗 Promiedos-NBA BackEnd — Integration Testing

Directrices para validar el encastre real entre HTTP (Elysia), servicios y PostgreSQL (Kysely).

## 📏 Reglas Obligatorias

1. **Factory `createApp()`:** Exponer una función pura `createApp()` en `src/app.ts` (Fase 1) separada de `src/index.ts` para instanciar Elysia sin abrir puertos de red.
2. **Inyección HTTP Nativa:** Usar `await app.handle(new Request('http://localhost/api/...'))` para probar rutas reales, validación TypeBox, serialización y códigos HTTP (`200`, `400`, `404`, `500`).
3. **Base de Datos Aislada:** Ejecutar suites de integración contra una base de datos de test dedicada (`DATABASE_URL_TEST`), nunca contra desarrollo ni producción.
4. **Limpieza Determinista:** Resetear o truncar tablas entre tests para garantizar independencia total del orden de ejecución.
5. **Ubicación:** Colocar las suites en `tests/integration/<dominio>.integration.spec.ts`.
