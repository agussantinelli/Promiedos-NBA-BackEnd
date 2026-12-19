---
name: global-context
description: Directriz maestra del proyecto Promiedos-NBA BackEnd. Provee el contexto arquitectónico global y OBLIGA al cumplimiento del resto de las skills.
---

# 🌍 Promiedos-NBA BackEnd — Contexto Global

Esta es la **regla maestra** del proyecto. Toda implementación en el backend de Promiedos-NBA debe respetar la arquitectura **Fastify v5 + Drizzle ORM + PostgreSQL** y las directrices de [`.agent/AGENTS.md`](../../AGENTS.md).

## 🏛️ Contexto Arquitectónico

El BackEnd usa una arquitectura liviana, unidireccional y por capas:

- **HTTP Layer (`src/routes/`):** Plugins y handlers Fastify con JSON Schema nativo. Sin lógica de negocio ni queries SQL.
- **Service Layer (`src/services/`):** Lógica de dominio NBA, agregaciones estadísticas, caché y consultas Drizzle.
- **Data Layer (`src/db/`):** Esquema Drizzle (`schema.ts`) y conexión `postgres-js` (`index.ts`).
- **Integrations Layer (`src/integrations/` — Fase 3):** Adaptadores resilientes hacia proveedores externos de datos NBA.

## ⚖️ Ley de Cumplimiento de Skills

Es **OBLIGATORIO** respetar las skills aplicables del catálogo completo ([`global-skills`](../global-skills/SKILL.md)):
1. **Arquitectura & Runtime:** `fastify`, `drizzle`, `node`, `nba-domain`.
2. **Calidad & Convenciones:** `code-quality`, `naming-conventions`, `readme-auto-sync`, `skill-generator`.
3. **Testing:** `test`, `test-enforcement`, `integration-testing`.
4. **Producción & Operación:** `security`, `observability`, `production-deploy`.
5. **Restricción Global:** `no-browser` (PROHIBICIÓN TOTAL del subagente del navegador).

## 🛡️ Flujo de Implementación

1. Verificar alcance y fase en `../Promiedos-NBA-FrontEnd/MANIFEST.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`.
2. Definir/actualizar el schema en `src/db/schema.ts` y migrar (`pnpm db:generate` → `pnpm db:migrate`).
3. Implementar lógica en `src/services/` junto con su test unitario 1:1 (`.spec.ts`).
4. Exponer el endpoint en `src/routes/<dominio>/` con JSON Schema y cubrirlo con test de integración.
5. Sincronizar documentación según `readme-auto-sync`.
