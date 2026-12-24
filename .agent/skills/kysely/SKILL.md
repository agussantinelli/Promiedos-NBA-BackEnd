---
name: kysely
description: Reglas y buenas prácticas obligatorias de Kysely (CamelCasePlugin, jsonArrayFrom, transacciones trx, migraciones e índices) con PostgreSQL en Promiedos-NBA BackEnd.
---

# 🗄️ Promiedos-NBA BackEnd — Kysely & PostgreSQL

Directrices obligatorias para la capa de persistencia en `src/db/` y las consultas en `src/repositories/` usando **Kysely**.

## 📏 Reglas Obligatorias

1. **Tipos de Esquema Únicos (`src/db/schema.ts`):** Definir `Database`, `*Table`, `*Row` (`Selectable`), `New*` (`Insertable`) y `*Update` (`Updateable`) en `src/db/schema.ts`.
2. **CamelCasePlugin (y Cuidado con JSONB / Siglas):** `src/db/index.ts` usa `new CamelCasePlugin()`, mapeando `snake_case` SQL ↔ `camelCase` TS. Tener presente dos reglas:
   - **JSONB:** también transforma claves internas de objetos JSONB; para insertar/actualizar columnas `jsonb`, usar `sql\`${JSON.stringify(value)}::jsonb\``.
   - **Evitar segmentos de 1 letra:** nombres como `teamAId` se traducen a `team_aid` (no `team_a_id`); usar siempre palabras completas (`firstTeamId` ↔ `first_team_id`).
3. **Selects Explícitos y Sin `SELECT *`:** Usar `.select(['id', 'name', ...])` en listados; usar `.executeTakeFirst()` o `.executeTakeFirstOrThrow()` en lugar de indexar `[0]`.
4. **Anidación en 1 Round-Trip (`jsonArrayFrom` / `jsonObjectFrom`):** Para relaciones (ej. boxscores de un partido o jugadores de un equipo), usar `jsonArrayFrom` / `jsonObjectFrom` de `kysely/helpers/postgres` en lugar de múltiples queries o loops N+1.
5. **Transacciones Seguras (`trx`):** Toda operación multi-tabla o seed/ingesta va en `await db.transaction().execute(async (trx) => { ... })`. **Prohibido** usar `db` global dentro del callback (usar siempre `trx`).
6. **Migraciones Versionadas (`kysely/migration`):**
   - Cada cambio de esquema se crea en `src/db/migrations/<NNN>_<nombre>.ts` (`up` y `down`) con DDL tipado (`db.schema`) y se aplica con `bun run db:migrate`.
   - En producción/cloud, ejecutar migraciones contra la conexión **directa** a PostgreSQL (no vía pooler transaccional PgBouncer) por el `pg_advisory_lock` de Kysely.
7. **Queries Exclusivas en Repositorios e Índices:** Prohibido ejecutar Kysely en `src/routes/` y `src/services/`. Definir índices en FKs y columnas filtradas (`scheduled_at`, `status`, `team_id`, `(player_id, game_id)`).
8. **Sin SQL Inseguro:** Usar siempre el query builder o tagged templates `sql\`...\`` parametrizados; nunca interpolar variables en strings SQL.

## ✅ Checklist de Verificación

- [ ] Migración `up`/`down` en `src/db/migrations/` y tipos en `src/db/schema.ts`.
- [ ] Queries en `src/repositories/` sin `SELECT *`, sin N+1 y usando `trx` dentro de transacciones.
- [ ] Cero queries Kysely dentro de `src/routes/` ni `src/services/`.
