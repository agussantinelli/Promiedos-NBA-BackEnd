---
name: integration-testing
description: Reglas para tests de integración HTTP con fastify.inject() y PostgreSQL de prueba en Promiedos-NBA BackEnd.
---

# 🔗 Promiedos-NBA BackEnd — Integration Testing

Directrices para validar el encastre real entre HTTP (Fastify), servicios y PostgreSQL (Drizzle).

## 📏 Reglas Obligatorias

1. **Factory `buildApp()`:** Exponer una función pura `buildApp()` en `src/app.ts` (Fase 1) separada de `src/index.ts` para instanciar Fastify sin abrir puertos de red.
2. **Inyección HTTP:** Usar `app.inject({ method, url, query, payload })` para probar rutas reales, validación JSON Schema, serialización y códigos HTTP (`200`, `400`, `404`, `500`).
3. **Base de Datos Aislada:** Ejecutar suites de integración contra una base de datos de test dedicada (`DATABASE_URL_TEST`), nunca contra desarrollo ni producción.
4. **Limpieza Determinista:** Resetear o truncar tablas entre tests (o envolver en transacciones revertidas) para garantizar independencia total del orden de ejecución.
5. **Ubicación:** Colocar las suites en `tests/integration/<dominio>.integration.spec.ts`.

## ✅ Checklist de Verificación

- [ ] Cada endpoint en `src/routes/` tiene al menos un test de camino feliz y uno de error/validación.
- [ ] `app.close()` se invoca en `afterAll` para no dejar handles abiertos.
- [ ] Ningún test de integración depende del estado dejado por otro test.
