# 🗄️ Kysely & PostgreSQL — Promiedos NBA BackEnd

> **Documento:** `docs/tech/04_KYSELY.md` · **Versiones:** `kysely ^0.29.10` + `kysely-postgres-js ^5.1.0` + `postgres ^3.4.11` · **Skill:** [`.agent/skills/kysely/SKILL.md`](../../.agent/skills/kysely/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Kysely** cumple el rol de **capa de acceso a datos SQL type-safe y gestor de migraciones** sobre PostgreSQL:

1. **Query Builder SQL explícito:** Expresa `JOIN`s, `jsonArrayFrom`, CTEs y agregaciones estadísticas NBA (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, elegibilidad de MVP) con control total del SQL generado y tipado estricto en compilación.
2. **Mapeo automático `snake_case` ↔ `camelCase`:** Mediante `CamelCasePlugin`, mantiene PostgreSQL en `snake_case` y TypeScript en `camelCase` sin mapeos manuales en cada query.
3. **Migraciones versionadas en TypeScript:** Reemplaza generadores externos con su `Migrator` + `FileMigrationProvider` integrado (`001`–`014` en `src/db/migrations/`).
4. **Aislamiento exclusivo en repositorios (`src/repositories/`):** Solo `src/repositories/` y los runners de `src/db/` ejecutan queries Kysely; está **prohibido** importar `kysely` en `src/routes/` o `src/services/`.

---

## 2. Ventajas Comparativas: Kysely vs Drizzle ORM vs Prisma

| Criterio | **Kysely (Elegido)** | Drizzle ORM | Prisma |
|---|---|---|---|
| **Paradigma** | Query builder **SQL-first** puro, type-safe | ORM / Query builder **SQL-like** | ORM completo con **schema DSL** (`schema.prisma`) |
| **Control SQL y Agregaciones NBA** | **Máximo:** `JOIN`s, `json_agg`, `NULLIF`, `Stocks` y rankings naturales 100% tipados | **Alto:** Muy bueno en SQL explícito, más rígido en agregaciones anidadas | **Medio/Bajo:** Incómodo en queries analíticas y `jsonb` complejo |
| **Codegen en Build** | **Cero** (interfaces TS puras en `src/db/schema.ts`) | **Cero** en runtime (`drizzle-kit` opcional) | **Sí** (`prisma generate` obligatorio tras cada cambio) |
| **Migraciones** | **`Migrator` integrado** en TS (`up`/`down`) | CLI externo `drizzle-kit` | `prisma migrate` |
| **Peso y Afinidad con Bun** | **Mínimo / Nativa** (JS puro sobre `postgres-js`) | **Mínimo / Nativa** | **Mayor** (query engine / binarios) |
| **Mapeo `snake_case` ↔ `camelCase`** | **Automático** con `CamelCasePlugin` | Manual en definición de cada columna | Automático vía `@map` |

---

## 3. Conexión Lazy y Readiness (`src/db/index.ts`)

Para evitar fallos al importar módulos en tests unitarios o builds sin `.env`, el cliente se inicializa bajo demanda (*lazy singleton*) leyendo la configuración validada desde `loadEnv()`:

```typescript
import { CamelCasePlugin, Kysely, sql } from 'kysely';
import { PostgresJSDialect } from 'kysely-postgres-js';
import postgres from 'postgres';
import { loadEnv } from '../utils/env';
import type { Database } from './schema';

let cachedPgClient: ReturnType<typeof postgres> | undefined;
let cachedDb: Kysely<Database> | undefined;

export function getPgClient() {
  if (!cachedPgClient) {
    const env = loadEnv();
    cachedPgClient = postgres(env.databaseUrl);
  }
  return cachedPgClient;
}

export function getDb(): Kysely<Database> {
  if (!cachedDb) {
    cachedDb = new Kysely<Database>({
      dialect: new PostgresJSDialect({ postgres: getPgClient() }),
      plugins: [new CamelCasePlugin()],
    });
  }
  return cachedDb;
}

export async function checkDatabaseReady(): Promise<boolean> {
  try {
    await sql`SELECT 1`.execute(getDb());
    return true;
  } catch {
    return false;
  }
}
```

- **`checkDatabaseReady()`:** Alimenta el endpoint `GET /health/ready` incorporado en Fase 14 para verificar conectividad real con PostgreSQL.
- **`CamelCasePlugin` y JSONB:** Traduce automáticamente nombres de columnas entre `snake_case` y `camelCase`; en columnas `jsonb` (`quarter_scores`, `broadcasters`, `roster`) hay que diseñar las claves sabiendo esta conversión global.

---

## 4. Casos Reales en `src/repositories/` y `src/db/`

1. **Lecturas sin N+1 (`jsonArrayFrom`):** En repositorios de partidos e historia (`game-repository.ts`, `history-franchises-repository.ts`), `jsonArrayFrom` agrupa parciales, boxscores o quintetos titulares en un único round-trip PostgreSQL.
2. **Modularización por subdominio (Fase 13):** Los repositorios históricos se dividieron en `history-awards-repository.ts`, `history-franchises-repository.ts` y `history-stories-repository.ts`, y el seed masivo se organizó en `src/db/seeders/` (`seed-players-and-bios.ts`, `seed-awards-and-championships.ts`, `seed-franchises-and-stories.ts`) usando transacciones atómicas (`trx`) e `INSERT ... ON CONFLICT DO UPDATE` idempotente.
3. **14 Migraciones Versionadas (`001`–`014`):** Cubren las 22 tablas del ecosistema (`leagues`, `seasons`, `teams`, `players`, `games`, `player_stats`, `team_season_stats`, `player_team_tenures`, `awards`, `championships` con `roster` JSONB, `championship_lineups`, `team_hall_of_fame`, `historical_records`, `daily_facts`, `team_history_profiles`, `historical_stories`, `franchise_relocations`, `franchise_logos`, `retired_jerseys`, `franchise_rivalries`, `iconic_squads`, `franchise_legends`).
4. **Índices compuestos en producción:** `games(scheduled_at, status)`, `players(team_id)`, único `(player_id, game_id)` en `player_stats` y claves naturales en tablas históricas garantizan lecturas `< 200ms` y re-seeding seguro.

---

## 5. Buenas Prácticas Obligatorias

- **Frontera estricta:** Toda query Kysely vive en `src/repositories/` (o `src/db/seeders/`), nunca en `src/routes/` ni `src/services/`.
- **Transacciones (`trx`):** Dentro de `db.transaction().execute(async (trx) => ...)`, usar siempre `trx` y nunca `getDb()` global.
- **Migraciones en producción:** Ejecutar `bun run db:migrate` contra conexión directa PostgreSQL (`5432`, sin transaction pooling) para no interferir con el `pg_advisory_lock` de Kysely; al finalizar `migrate.ts` cierra el pool con `await getPgClient().end()`.
