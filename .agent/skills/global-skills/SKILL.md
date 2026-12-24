---
name: global-skills
description: Catálogo central de skills para el BackEnd de Promiedos-NBA (Bun + Elysia + Kysely).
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
7. **[bun](../bun/SKILL.md):** Buenas prácticas de Bun runtime, `.env` nativo, ESM y no-blocking.
8. **[elysia](../elysia/SKILL.md):** Plugins por dominio, TypeBox (`t`), tipado inferido y manejo de errores.
9. **[kysely](../kysely/SKILL.md):** Tipos `Database`, `CamelCasePlugin`, migraciones y queries eficientes en PostgreSQL.
10. **[nba-domain](../nba-domain/SKILL.md):** Modelo de dominio NBA, métricas (`PPG`, `Stocks`), estados de partido y escalabilidad multi-liga.
11. **[security](../security/SKILL.md):** CORS estricto, Helmet/OWASP, rate limiting, validación y manejo de secretos.
12. **[observability](../observability/SKILL.md):** Logger centralizado (`src/utils/logger.ts`), formato legible en dev / JSON en prod y `x-request-id`.
13. **[test](../test/SKILL.md):** Estándar de tests unitarios con `bun test`, patrón AAA y mocking determinista.
14. **[test-enforcement](../test-enforcement/SKILL.md):** Cobertura obligatoria 1:1 para archivos en `src/services/` y `src/utils/`.
15. **[test-structure](../test-structure/SKILL.md):** Organización obligatoria de unit tests dentro de subcarpetas `tests/` por directorio.
16. **[integration-testing](../integration-testing/SKILL.md):** Tests de integración HTTP (`app.handle(new Request(...))`) con base de datos PostgreSQL de test.
17. **[production-deploy](../production-deploy/SKILL.md):** Variables de entorno, build `bun`, migraciones seguras y checklist de deploy.
18. **[no-browser](../no-browser/SKILL.md):** Prohibición absoluta del subagente del navegador en Promiedos-NBA.
19. **[env-config](../env-config/SKILL.md):** Prohibición de hardcodear variables/URLs/fallbacks de entorno en código y lectura centralizada desde `.env`.
20. **[api-providers](../api-providers/SKILL.md):** Contrato `NbaDataProvider`, `http-client.ts` resiliente, validación TypeBox y caché TTL en `src/providers/`.
21. **[history-seeding](../history-seeding/SKILL.md):** Modularización de `src/db/history/`, resolución de FKs e idempotencia en `db:seed-history`.
22. **[file-size-and-modularization](../file-size-and-modularization/SKILL.md):** Límite blando de `500` líneas, límite duro de `700` líneas y división modular de archivos extensos.

## 🛠️ Uso

1. **Antes de codear:** Consultá las skills relevantes a tu cambio.
2. **Consistencia:** Si una skill define un patrón, seguilo sin excepciones.
3. **Evolución:** Al introducir un patrón nuevo, creá o actualizá la skill usando `skill-generator`.
