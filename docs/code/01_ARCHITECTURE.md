# 🏛️ Arquitectura del BackEnd — Promiedos NBA

> **Documento:** `docs/code/01_ARCHITECTURE.md` · **Repositorio:** `Promiedos-NBA-BackEnd`

---

## 1. Visión de Capas y Flujo de Datos

`Promiedos-NBA-BackEnd` implementa una **arquitectura por capas liviana y unidireccional** sobre **Bun**, **Elysia**, **Kysely** y **PostgreSQL**. Su diseño prioriza el rendimiento nativo de Bun, queries SQL explícitas type-safe, inferencia de tipos con TypeBox y testeo directo con `app.handle(new Request(...))`.

```mermaid
flowchart TD
    Client["Promiedos-NBA-FrontEnd (SvelteKit)\nHTTP / JSON"] --> Entry["src/index.ts / src/app.ts\nBun + Elysia (CORS, Security, RateLimit)"]
    Entry --> Routes["HTTP Layer — src/routes/<dominio>/\nValidación TypeBox (t) + Tipado Inferido"]
    Routes --> Services["Service Layer — src/services/\nLógica de Dominio NBA + Cálculos + Caché"]
    Services --> Repositories["Repository Layer — src/repositories/\nQueries Kysely + Mapeo a DTO (src/types/)"]
    Services --> Utils["Shared Utilities — src/utils/\nFormateo, fechas ET/UTC, fórmulas puras"]
    Repositories --> DB["Data Layer — src/db/\nKysely (index.ts + schema.ts + migrations/)"]
    Services -. "Fase 6" .-> Providers["Providers Layer — src/providers/\nAdaptadores resilientes a APIs NBA externas"]
    DB --> PG[("PostgreSQL\nvia postgres-js")]
```

### Regla de Dependencias ("Encastre")

| Capa | Puede importar de | Prohibido importar de |
|---|---|---|
| `src/index.ts` | `src/app.ts`, `elysia`, `@elysiajs/cors` | Consultas Kysely directas |
| `src/routes/**` | `src/services/**`, `src/types/**`, `elysia` (`t`) | `src/db/**`, `src/repositories/**` |
| `src/services/**` | `src/repositories/**`, `src/types/**`, `src/utils/**`, `src/providers/**` | `kysely`, `src/db/**`, `elysia`, objetos HTTP |
| `src/repositories/**` | `src/db/**`, `src/types/**`, `kysely` | `src/routes/**`, `src/services/**`, `elysia` |
| `src/utils/**` | Solo funciones puras y tipos TS | `src/db/**`, `elysia`, estado global mutable |
| `src/db/**` | `kysely`, `kysely-postgres-js`, `postgres` | `src/routes/**`, `src/services/**`, `src/repositories/**` |

---

## 2. Árbol Real y Evolución Planificada

### Estado Actual Real (Fase 0)
```text
src/
├── db/
│   ├── migrations/
│   │   └── 001_initial_schema.ts  # Migración inicial (teams, players, games, player_stats)
│   ├── index.ts                   # Cliente Kysely + PostgresJSDialect + CamelCasePlugin
│   ├── migrate.ts                 # Runner Kysely Migrator
│   └── schema.ts                  # Tipos Database, *Table, *Row, New*, *Update
└── index.ts                       # Instancia Elysia, @elysiajs/cors, GET /health y Bun server
```

### Estructura Real Implementada
```text
src/
├── app.ts                    # Factory createApp() testeable con app.handle(new Request(...))
├── index.ts                  # Bootstrapping del servidor Bun + Elysia, sync inicial y graceful shutdown
├── db/
│   ├── index.ts              # Pool postgres-js + Kysely client lazy + CamelCasePlugin
│   ├── migrate.ts            # Runner Kysely Migrator
│   ├── migrations/           # 001..014 (schema, ligas, arenas, broadcasters, tenures, boxscores, historia `009`–`012`, player_bio `013`, planteles campeones `014`)
│   ├── history/              # Catálogo histórico modular (players, player-bios*, awards, championships, championship-rosters, franchise-legends, iconic-squads, hall-of-fame, records, daily-facts, team-profiles, stories, relocations-and-logos, retired-jerseys-and-rivalries)
│   ├── seeders/              # Runners modulares de seeding (seed-history-types, seed-players-and-bios, seed-awards-and-championships, seed-franchises-and-stories)
│   ├── schema.ts             # Tipos Database, *Table, *Row, New*, *Update
│   ├── seed.ts               # Seed idempotente (liga NBA, temporada activa y 30 franquicias)
│   ├── seed-history.ts       # Orquestador del seed histórico idempotente (`bun run db:seed-history`)
│   ├── teams-data.ts         # Catálogo base de las 30 franquicias
│   └── team-details-data.ts  # Nicknames, head coaches y coordenadas/datos de arenas
├── providers/                # espn-nba-provider, espn-schemas, espn-mappers, rss-news-provider, http-client y MemoryCacheStore (+ tests/)
├── repositories/             # Queries Kysely modulares (history-*, stats-repository-types, team/player/game/standing) (+ tests/)
├── routes/                   # Plugins Elysia: games, standings, teams, players, stats, news, history
├── services/                 # Lógica de dominio desacoplada (incl. mvp-tracker-service, player-stats-service) (+ tests/)
├── types/                    # DTOs y contratos por dominio
└── utils/                    # Env (loadEnv), errores (AppError), logger y fechas NBA (+ tests/)
```

### Ejemplo Real — Factory `createApp()` (`src/app.ts`)
```typescript
export function createApp(options: CreateAppOptions = {}) {
  const env = options.corsOrigin ? null : loadEnv();
  const corsOrigin = options.corsOrigin ?? env?.corsOrigin ?? '';

  return new Elysia()
    .use(cors({ origin: corsOrigin === '*' ? true : corsOrigin }))
    .onRequest(({ request }) => { /* requestId + timer */ })
    .onAfterResponse(({ request, set }) => { /* structured request log */ })
    .onError(({ code, error, request, set }) => { /* AppError / validation / 500 */ })
    .get('/health', () => ({ status: 'ok' }))
    .use(gamesRoutes)
    .use(standingsRoutes)
    .use(teamsRoutes)
    .use(playersRoutes)
    .use(newsRoutes);
}
```

---

## 3. Ciclo de Vida del Servidor y de una Request

### Arranque del Proceso (`src/index.ts`)
1. Bun carga `.env` automáticamente sin dependencias externas (`dotenv` innecesario).
2. Se instancia `new Elysia()` registrando `@elysiajs/cors` con `CORS_ORIGIN`.
3. Se registran rutas de salud (`/health`) y plugins de dominio (`/api/*`).
4. `.listen({ port, hostname })` inicia el servidor HTTP nativo de Bun (por defecto `0.0.0.0:3000`).

### Ciclo de Vida de una Request HTTP (Elysia)
```mermaid
sequenceDiagram
    participant C as Cliente (SvelteKit)
    participant E as Elysia Core (CORS / Hooks)
    participant V as TypeBox Schema Validator (t)
    participant R as Route Handler (src/routes)
    participant S as Service (src/services)
    participant D as Kysely + PostgreSQL

    C->>E: GET /api/games/today
    E->>V: Validar params / query
    alt Inválido
        V-->>C: 422 / 400 Validation Error
    else Válido
        V->>R: Context tipado
        R->>S: Invocar función de dominio
        S->>D: Query parametrizada Kysely
        D-->>S: Filas tipadas
        S-->>R: DTO de dominio
        R-->>C: 200 OK (JSON serializado)
    end
```

---

## 4. Relación con el Repositorio Hermano

El FrontEnd ([`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd)) consume exclusivamente los endpoints JSON de esta API desde sus `load` functions de SvelteKit (SSR y CSR) a través de `src/lib/services/`. La frontera entre ambos repositorios es el contrato HTTP documentado en [`04_API_ENDPOINTS_CATALOG.md`](./04_API_ENDPOINTS_CATALOG.md).
