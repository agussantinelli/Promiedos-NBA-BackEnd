---
name: kysely
description: Reglas obligatorias de modelado, queries, CamelCasePlugin, índices y migraciones con Kysely y PostgreSQL en Promiedos-NBA BackEnd.
---

# 🗄️ Promiedos-NBA BackEnd — Kysely & PostgreSQL

Directrices para gestionar la capa de persistencia en `src/db/` y las consultas en `src/services/` usando **Kysely**.

## 📏 Reglas Obligatorias

1. **Tipos de Esquema Únicos:** Las interfaces de tablas (`Database`, `*Table`, `*Row`, `New*`, `*Update`) viven en `src/db/schema.ts`.
2. **CamelCasePlugin:** `src/db/index.ts` registra `new CamelCasePlugin()`, por lo que las tablas/columnas SQL en `snake_case` se mapean automáticamente a propiedades TypeScript `camelCase`.
3. **Migraciones Versionadas:** Todo cambio de esquema se define en `src/db/migrations/<NNN>_<nombre>.ts` (`up` / `down`) usando `db.schema` de Kysely y se aplica con `bun run db:migrate`.
4. **Queries en Servicios:** Toda consulta `db.selectFrom()`, `db.insertInto()`, `db.updateTable()`, `db.deleteFrom()` reside exclusivamente en `src/services/`, nunca en `src/routes/`.
5. **Selects Explícitos e Índices:** Seleccionar solo las columnas necesarias (`.select([...])`) y definir índices en claves foráneas y columnas filtradas frecuentemente (`scheduled_at`, `status`, `team_id`, `player_id`, `game_id`).
6. **Transacciones e Idempotencia:** Operaciones de ingesta o seed multi-tabla deben ejecutarse dentro de `db.transaction().execute(...)` usando `.onConflict(...)` cuando corresponda.
7. **Sin SQL Inseguro:** Nunca concatenar input de usuario en strings SQL; usar siempre el query builder de Kysely o tagged templates `sql\`...\`` parametrizados.

## ✅ Checklist de Verificación

- [ ] Migración `up` y `down` agregada en `src/db/migrations/`.
- [ ] Tipos actualizados en `src/db/schema.ts` en `camelCase`.
- [ ] Sin queries Kysely dentro de `src/routes/`.
