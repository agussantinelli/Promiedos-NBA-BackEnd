# 🗄️ Kysely & PostgreSQL — Promiedos NBA BackEnd

> **Documento:** `docs/tech/04_KYSELY.md` · **Versiones:** `kysely ^0.29.10` + `kysely-postgres-js ^5.1.0` + `postgres ^3.4.11` · **Skill:** [`.agent/skills/kysely/SKILL.md`](../../.agent/skills/kysely/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Kysely** cumple el rol de **capa de acceso a datos SQL type-safe y gestor de migraciones** sobre PostgreSQL:
1. **Query Builder SQL explícito:** Expresa `JOIN`s, CTEs y agregaciones estadísticas NBA (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`) con control total del SQL generado y tipado estricto en compilación.
2. **Mapeo automático `snake_case` ↔ `camelCase`:** Mediante `CamelCasePlugin`, mantiene PostgreSQL en `snake_case` y TypeScript en `camelCase` sin mapeos manuales.
3. **Migraciones versionadas en TypeScript:** Reemplaza generadores externos con su `Migrator` + `FileMigrationProvider` integrado (`src/db/migrations/`).
4. **Aislamiento exclusivo en servicios:** Solo `src/services/` y scripts de `src/db/` ejecutan queries Kysely; nunca se expone en `src/routes/`.

---

## 2. Cuadro Comparativo: Kysely vs Drizzle ORM vs Prisma vs EF Core

| Criterio | Kysely (Elegido) | Drizzle ORM | Prisma | EF Core (.NET) |
|---|---|---|---|---|
| **Ecosistema / Lenguaje** | TypeScript / JS (Bun / Node) | TypeScript / JS (Bun / Node) | TypeScript / JS (Node / Edge) | C# / .NET |
| **Paradigma** | Query builder **SQL-first** puro, type-safe | ORM / Query builder **SQL-like** con schema en TS | ORM completo con **schema DSL** (`schema.prisma`) | ORM completo **Data Mapper / Unit of Work** (`DbContext` + LINQ) |
| **Control SQL y Agregaciones NBA** | **Máximo:** `JOIN`s, CTEs, `GROUP BY`, `NULLIF`, `Stocks` naturales y 100% tipados | **Alto:** Muy bueno en SQL explícito, algo más rígido en subqueries complejas | **Medio/Bajo:** Excelente en CRUD y relaciones; incómodo en agregaciones analíticas complejas | **Alto con LINQ:** Traduce LINQ a SQL (con `FromSql` para SQL crudo complejo) |
| **Codegen en Build** | **Cero** (interfaces TS puras en `src/db/schema.ts`) | **Cero** en runtime (opcional para `drizzle-kit`) | **Sí** (`prisma generate` obligatorio tras cada cambio) | **Opcional** (Compiled Models / `dotnet ef` en migraciones) |
| **Migraciones** | **`Migrator` integrado** en código TS (`up`/`down`) | CLI externo `drizzle-kit` (genera `.sql`) | `prisma migrate` muy maduro y automático | **`dotnet ef migrations`** (`Up`/`Down` en C#, muy maduro) |
| **Peso y Afinidad con Bun** | **Mínimo / Nativa** (JS puro sin binarios nativos) | **Mínimo / Nativa** | **Mayor** (query engine / driver adapters) | **No aplica** (requiere runtime .NET) |
| **Mapeo `snake_case` ↔ `camelCase`** | **Automático** con `CamelCasePlugin` | Manual en definición de cada columna (`pgTable`) | Automático vía `@map` en `schema.prisma` | Convención configurable (`UseSnakeCaseNamingConvention`) |

---

## 3. Configuración del Cliente (`src/db/index.ts`)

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
- **`CamelCasePlugin` (y detalle JSONB):** Traduce identificadores `camelCase` en TS a `snake_case` en PostgreSQL. Como transforma resultados de forma global, si una columna `jsonb` almacena claves literales que no deben mutar, hay que tenerlo en cuenta al diseñar ese payload.

---

## 4. Modelado de Tipos (`src/db/schema.ts`)

La interfaz `Database` declara cada tabla y expone tipos derivados con los helpers oficiales de Kysely:
- `Generated<T>`: columnas autogeneradas o con valor `DEFAULT` (`id`, `createdAt`, `status`, stats en `0`).
- `Selectable<T>` (`*Row`): fila devuelta por `selectFrom`.
- `Insertable<T>` (`New*`): payload esperado en `insertInto`.
- `Updateable<T>` (`*Update`): payload parcial permitido en `updateTable`.

---

## 5. Buenas Prácticas y Ejemplos de Código en Promiedos NBA

### Ejemplo 1 — Consulta Explícita (`executeTakeFirst` sin `SELECT *`)
```typescript
import { db } from '../db';
import type { Conference, TeamRow } from '../db/schema';

export async function getTeamsByConference(
  conference: Conference,
): Promise<Pick<TeamRow, 'id' | 'name' | 'abbreviation' | 'city'>[]> {
  return db
    .selectFrom('teams')
    .select(['id', 'name', 'abbreviation', 'city'])
    .where('conference', '=', conference)
    .orderBy('name', 'asc')
    .execute();
}
```

### Ejemplo 2 — Anidación en 1 Round-Trip (`jsonArrayFrom` de `kysely/helpers/postgres`)
Evita queries N+1 al traer un equipo con su plantel o un partido con su boxscore en una sola consulta PostgreSQL (`json_agg` + `coalesce`):
```typescript
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import { db } from '../db';

export async function getTeamWithRoster(teamId: number) {
  return db
    .selectFrom('teams')
    .select((eb) => [
      'teams.id',
      'teams.name',
      'teams.abbreviation',
      jsonArrayFrom(
        eb
          .selectFrom('players')
          .select(['players.id', 'players.firstName', 'players.lastName', 'players.position'])
          .whereRef('players.teamId', '=', 'teams.id')
          .orderBy('players.lastName', 'asc'),
      ).as('roster'),
    ])
    .where('teams.id', '=', teamId)
    .executeTakeFirst();
}
```

### Ejemplo 3 — `JOIN` y Agregación Estadística (`PPG` y `Stocks`)
```typescript
import { sql } from 'kysely';
import { db } from '../db';

export async function getStocksLeaders(limit: number) {
  return db
    .selectFrom('playerStats as ps')
    .innerJoin('players as p', 'p.id', 'ps.playerId')
    .select([
      'p.id as playerId',
      'p.firstName',
      'p.lastName',
      sql<number>`round(avg(ps.points)::numeric, 1)::float`.as('ppg'),
      sql<number>`round(avg(ps.steals + ps.blocks)::numeric, 1)::float`.as('stocksPerGame'),
    ])
    .groupBy(['p.id', 'p.firstName', 'p.lastName'])
    .orderBy('stocksPerGame', 'desc')
    .limit(limit)
    .execute();
}
```

### Ejemplo 4 — Transacción (`trx`) e `INSERT ... ON CONFLICT` Idempotente
Dentro de `db.transaction().execute(async (trx) => ...)`, usar **siempre `trx`** (nunca `db` global) para garantizar atomicidad y rollback automático ante excepciones:
```typescript
import { db } from '../db';
import type { NewTeam } from '../db/schema';

export async function upsertTeams(rows: NewTeam[]): Promise<void> {
  await db.transaction().execute(async (trx) => {
    for (const team of rows) {
      await trx
        .insertInto('teams')
        .values(team)
        .onConflict((oc) =>
          oc.column('abbreviation').doUpdateSet({
            name: team.name,
            city: team.city,
            conference: team.conference,
            division: team.division,
          }),
        )
        .execute();
    }
  });
}
```

---

## 6. Migraciones Versionadas (`Migrator` + `FileMigrationProvider`)

Las migraciones residen en `src/db/migrations/<NNN>_<nombre>.ts` (actualmente [`001_initial_schema.ts`](../../src/db/migrations/001_initial_schema.ts)) y se ejecutan con `bun run db:migrate` ([`src/db/migrate.ts`](../../src/db/migrate.ts)):
- Importar `Migrator` y `FileMigrationProvider` desde `'kysely/migration'`.
- Cada migración exporta `up(db)` y `down(db)` usando `db.schema` (DDL transaccional en PostgreSQL).
- Al cerrar la ejecución, `migrate.ts` cierra el pool con `await pgClient.end()`.
- **Nota de producción (PgBouncer / Poolers):** Ejecutar `db:migrate` siempre contra la URL de conexión **directa** a PostgreSQL (puerto `5432`), no a través de un pooler en modo *transaction pooling*, para no interferir con el `pg_advisory_lock` de Kysely.

---

## 7. Pool, SSL e Índices en Producción

- Configurar `ssl: 'require'` (o `?sslmode=require` en `DATABASE_URL`) y límites de pool (`max`, `idle_timeout`, `connect_timeout`) en Fase 8–9.
- Agregar índices compuestos en Fase 1–4 sobre `games(scheduled_at, status)`, `players(team_id)` y único `(player_id, game_id)` en `player_stats`.
