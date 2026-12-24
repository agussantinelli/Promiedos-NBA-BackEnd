---
name: global-context
description: Directriz maestra del proyecto Promiedos-NBA BackEnd. Provee el contexto arquitectónico global y OBLIGA al cumplimiento del resto de las skills.
---

# 🌍 Promiedos-NBA BackEnd — Contexto Global

Esta es la **regla maestra** del proyecto. Toda implementación en el backend de Promiedos-NBA debe respetar la arquitectura **Bun + Elysia + Kysely + PostgreSQL** y las directrices de [`.agent/AGENTS.md`](../../AGENTS.md).

## 🏛️ Contexto Arquitectónico

El BackEnd usa una arquitectura liviana, unidireccional y por capas:

- **HTTP Layer (`src/routes/`):** Plugins y handlers Elysia con validación TypeBox (`t`). Sin lógica de negocio ni queries SQL.
- **Service Layer (`src/services/`):** Lógica de dominio NBA, agregaciones estadísticas y coordinación de caché.
- **Repository Layer (`src/repositories/`):** Queries SQL type-safe con Kysely y mapeo hacia DTOs (`src/types/`).
- **Data Layer (`src/db/`):** Tipos `Database` (`schema.ts`), migraciones (`migrations/`) y cliente lazy (`getDb()`).
- **Providers Layer (`src/providers/`):** Adaptadores resilientes hacia fuentes externas (`EspnNbaDataProvider`, `RssNewsProvider`).

## ⚖️ Ley de Cumplimiento de Skills

Es **OBLIGATORIO** respetar las skills aplicables del catálogo completo ([`global-skills`](../global-skills/SKILL.md)):
1. **Arquitectura & Runtime:** `elysia`, `kysely`, `bun`, `nba-domain`, `api-providers`, `history-seeding`, `env-config`.
2. **Calidad & Convenciones:** `code-quality`, `naming-conventions`, `file-size-and-modularization`, `readme-auto-sync`, `skill-generator`.
3. **Testing:** `test`, `test-enforcement`, `test-structure`, `integration-testing`.
4. **Producción & Operación:** `security`, `observability`, `production-deploy`.
5. **Restricción Global:** `no-browser` (PROHIBICIÓN TOTAL del subagente del navegador).

## 🛡️ Flujo de Implementación

1. Verificar alcance y fase en `../Promiedos-NBA-FrontEnd/MANIFEST.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`.
2. Definir/actualizar tipos en `src/db/schema.ts`, crear migración en `src/db/migrations/` y ejecutar `bun run db:migrate`.
3. Implementar queries Kysely en `src/repositories/` y lógica de dominio en `src/services/` junto con su test unitario en `tests/<nombre>.spec.ts`.
4. Exponer el endpoint en `src/routes/<dominio>/` con TypeBox (`t`) y cubrirlo con test de integración en `tests/integration/`.
5. Sincronizar documentación según `readme-auto-sync`.
