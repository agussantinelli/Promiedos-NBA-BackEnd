# 🗄️ Kysely & PostgreSQL — Promiedos NBA BackEnd

> **Documento:** `docs/tech/04_KYSELY.md` · **Versiones:** `kysely ^0.29.10` + `kysely-postgres-js ^5.1.0` + `postgres ^3.4.11` · **Skill:** [`.agent/skills/kysely/SKILL.md`](../../.agent/skills/kysely/SKILL.md)

---

## 1. Configuración del Cliente (`src/db/index.ts`)

```typescript
import { CamelCasePlugin, Kysely } from 'kysely';
import { PostgresJSDialect } from 'kysely-postgres-js';
import postgres from 'postgres';
import type { Database } from './schema';

export const pgClient = postgres(process.env.DATABASE_URL!);

export const db = new Kysely<Database>({
  dialect: new PostgresJSDialect({ postgres: pgClient }),
  plugins: [new CamelCasePlugin()],
});
```

- **`PostgresJSDialect`:** Conecta Kysely sobre el driver rápido `postgres-js`.
- **`CamelCasePlugin`:** Traduce automáticamente identificadores `camelCase` en TypeScript (`firstName`, `homeTeamId`, `playerStats`) a `snake_case` en PostgreSQL (`first_name`, `home_team_id`, `player_stats`).

---

## 2. Modelado de Tipos (`src/db/schema.ts`)

La interfaz `Database` declara cada tabla y expone tipos derivados con los helpers oficiales de Kysely:
- `Generated<T>`: columnas autogeneradas o con valor `DEFAULT` (`id`, `createdAt`, `status`, stats en `0`).
- `Selectable<T>` (`*Row`): fila devuelta por `selectFrom`.
- `Insertable<T>` (`New*`): payload esperado en `insertInto`.
- `Updateable<T>` (`*Update`): payload parcial permitido en `updateTable`.

---

## 3. Queries Analíticas NBA en Servicios

Kysely brilla en consultas estadísticas complejas necesarias desde Fase 1 y Fase 2:
- **Selects explícitos:** `.select(['id', 'firstName', 'lastName'])` evita traer columnas innecesarias.
- **Agregaciones y Stocks:** Uso de `sql<number>\`...\`` tipado o `db.fn.sum` / `db.fn.avg` para calcular `PPG`, `APG`, `RPG`, `BPG`, `SPG` y `Stocks` (`steals + blocks`) directamente en PostgreSQL con protección `NULLIF(COUNT(*), 0)`.
- **Transacciones e Idempotencia:** Para ingesta y seeds, usar `await db.transaction().execute(async (trx) => { ... })` junto con `.onConflict((oc) => oc.column(...).doUpdateSet(...))`.

---

## 4. Migraciones Versionadas (`Migrator` + `FileMigrationProvider`)

Las migraciones residen en `src/db/migrations/<NNN>_<nombre>.ts` (actualmente [`001_initial_schema.ts`](../../src/db/migrations/001_initial_schema.ts)) y se ejecutan con `bun run db:migrate` ([`src/db/migrate.ts`](../../src/db/migrate.ts)):
- Importar `Migrator` y `FileMigrationProvider` desde `'kysely/migration'`.
- Cada migración exporta `up(db)` y `down(db)` usando `db.schema` (DDL tipado).
- Al cerrar la ejecución, `migrate.ts` cierra el pool con `await pgClient.end()`.

---

## 5. Pool, SSL e Índices en Producción

- Configurar `ssl: 'require'` (o `?sslmode=require` en `DATABASE_URL`) y límites de pool (`max`, `idle_timeout`, `connect_timeout`) en Fase 4.
- Agregar índices compuestos en Fase 1–2 sobre `games(scheduled_at, status)`, `players(team_id)` y único `(player_id, game_id)` en `player_stats`.
