---
name: global-skills
description: Catálogo central de skills para el BackEnd de Promiedos-NBA (Fastify + Drizzle).
---

# 📚 Promiedos-NBA BackEnd — Skills Catalog

Índice maestro de todas las directrices normativas del BackEnd. **DEBEN** respetarse en todo momento junto con [`.agent/AGENTS.md`](../../AGENTS.md).

## ⚙️ Catálogo Completo de Skills

1. **[global-context](../global-context/SKILL.md):** Regla maestra — arquitectura por capas y flujo obligatorio de implementación.
2. **[global-skills](./SKILL.md):** Este índice maestro de skills del BackEnd.
3. **[skill-generator](../skill-generator/SKILL.md):** Plantilla y proceso para crear y registrar nuevas skills.
4. **[readme-auto-sync](../readme-auto-sync/SKILL.md):** Sincronización obligatoria de `README.md`, `MANIFEST.md`, `ROADMAP.md` y `AGENTS.md`.
5. **[code-quality](../code-quality/SKILL.md):** SOLID, DRY, Type Safety, Zero-Noise y política Sin Comentarios.
6. **[naming-conventions](../naming-conventions/SKILL.md):** Convenciones de archivos (`kebab-case`), código (`camelCase`) y DB (`snake_case`).
7. **[node](../node/SKILL.md):** Buenas prácticas de Node.js ESM, `async/await`, `dotenv` y no-blocking.
8. **[fastify](../fastify/SKILL.md):** Plugins por dominio, JSON Schema nativo, tipado de handlers y manejo de errores.
9. **[drizzle](../drizzle/SKILL.md):** Esquema PostgreSQL, migraciones, relaciones, índices y queries eficientes.
10. **[nba-domain](../nba-domain/SKILL.md):** Modelo de dominio NBA, métricas (`PPG`, `Stocks`), estados de partido y escalabilidad multi-liga.
11. **[security](../security/SKILL.md):** CORS estricto, Helmet/OWASP, rate limiting, validación y manejo de secretos.
12. **[observability](../observability/SKILL.md):** Pino logging estructurado, health checks, trazabilidad y Sentry.
13. **[test](../test/SKILL.md):** Estándar de tests unitarios con Vitest, patrón AAA y mocking determinista.
14. **[test-enforcement](../test-enforcement/SKILL.md):** Cobertura obligatoria 1:1 para archivos en `src/services/` y `src/utils/`.
15. **[integration-testing](../integration-testing/SKILL.md):** Tests de integración HTTP (`fastify.inject()`) con base de datos PostgreSQL de test.
16. **[production-deploy](../production-deploy/SKILL.md):** Variables de entorno, build `tsc`, migraciones seguras y checklist de deploy.
17. **[no-browser](../no-browser/SKILL.md):** Prohibición absoluta del subagente del navegador en Promiedos-NBA.

## 🛠️ Uso

1. **Antes de codear:** Consultá las skills relevantes a tu cambio.
2. **Consistencia:** Si una skill define un patrón, seguilo sin excepciones.
3. **Evolución:** Al introducir un patrón nuevo, creá o actualizá la skill usando `skill-generator`.
