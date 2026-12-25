# 🤖 Promiedos-NBA BackEnd — Guía Maestra Operativa (AGENTS.md)

> **Punto de entrada obligatorio para agentes IA y desarrolladores.**
> Antes de modificar código o arquitectura, leé este documento junto con [`MANIFEST.md`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/MANIFEST.md) y [`ROADMAP.md`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md) *(ambos ubicados en `../Promiedos-NBA-FrontEnd/`)* y las skills específicas de tu tarea.

---

## 1. Descripción del Proyecto y Resumen de Etapas

**Promiedos-NBA BackEnd** es la API REST del ecosistema **Promiedos NBA** (repo hermano: [`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd)). Centraliza resultados de la NBA, boxscores, estadísticas avanzadas (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`), datos históricos y fichas de franquicias en español, sobre una base preparada para escalar a múltiples ligas de baloncesto.

Los documentos estratégicos centrales (`MANIFEST.md` y `ROADMAP.md`) se ubican exclusivamente en `Promiedos-NBA-FrontEnd` e involucran ambos repositorios.

| Fase | Resumen | Estado |
|---|---|---|
| **Fase 0** | Fundación, scaffold Bun + Elysia + Kysely, schema inicial, `.agent/` y `docs/` | ✅ Completada |
| **Fase 1** | Base de datos PostgreSQL, migraciones `001` + `002` y `seed.ts` NBA | ✅ Completada |
| **Fase 2** | Core NBA (`teams`, `games`, `players`, `standings`), repositorios y `bun test` | ✅ Completada |
| **Fase 3** | Integración con FrontEnd (`/` + `/standings` + `/teams` + `/games/[id]`) | ✅ Completada |
| **Fase 4** | Investigación de APIs en tiempo real y contrato `NbaDataProvider` | ✅ Completada |
| **Fase 5** | Datos reales en vivo desde ESPN/RSS, caché LRU+TTL, roster con `player_team_tenures` y broadcasters | ✅ Completada |
| **Fase 6** | Boxscores completos (`008`), `stats-math` (`Stocks`), `/api/stats/leaders`, `/api/players/:id/stats` y `/api/teams/:id/stats` | ✅ Completada |
| **Fase 7** | Tiempo Real UI, Noticias y Resiliencia en FrontEnd | ✅ Completada |
| **Fase 8** | Archivo Histórico (NBA/ABA, Palmarés, HoF, Dato del día, Perfiles `009`–`010`) | ✅ Completada |
| **Fase 9** | Seeding Histórico Masivo (`011` + `db:seed-history`), `/api/players/:id/history`, `/api/teams/:id/history` y mejora sideral `/players/[id]` & `/teams/[id]` | ✅ Completada |
| **Fase 10** | Crónicas, Mejores Historias y Datos Curiosos NBA/ABA (`011` + `db:seed-history`) | 🟡 Seed BE ✅ / API+FE ⬜ |
| **Fase 11** | Trayectoria, MVP Tracker y Mapa de Estadios (`013_player_bio`) | ✅ Completada |
| **Fase 12** | Equipos Históricos Icónicos, Top 3 Leyendas, `89` Planteles Campeones (`012` + `014`), Playoff Bracket y `ScoreCard` por Fase | ✅ Completada |
| **Fase 13** | Auditoría de Tamaño (`500`/`700` líneas), Modularización y Granularización de Componentes | ✅ Completada |
| **Fase 14** | Hardening de Seguridad y Observabilidad (`CORS_ORIGIN`, OWASP, rate limit `429`, `/health/ready`, `@sentry/bun`) | ✅ Completada |
| **Fase 15** | Suite E2E Playwright (`11` flujos en móvil/desktop desde `Promiedos-NBA-FrontEnd`) | ✅ Completada |
| **Fase 16** | Infraestructura Cloud y Deploy en Producción (Railway + PostgreSQL + Cloudflare Workers) | ✅ Completada |
| **Fase 17** | Monetización No Invasiva (Google AdSense) | ⬜ Pendiente |
| **Fase 18** | Mundial de Básquet (FIBA) y Juegos Olímpicos (JJOO) | ⬜ Pendiente |
| **Fase 19** | Expansión Multi-Liga (solo partidos): Liga Nacional (LNB) y Eliminatorias Sudamericanas | ⬜ Pendiente |

---

## 2. Stack Tecnológico

| Tecnología | Versión (`package.json`) | Rol en el Sistema |
|---|---|---|
| **Bun** | `>= 1.5.0` (`@types/bun ^1.5.0`) | Runtime JS/TS nativo, package manager (`bun.lock`), bundler y test runner (`bun test`). |
| **TypeScript** | `^5.9.3` | Tipado estático estricto (`strict: true`, `moduleResolution: "bundler"`). |
| **Elysia** | `^1.4.33` | Framework HTTP ergonómico de alto rendimiento con validación TypeBox (`t`) integrada. |
| **@elysiajs/cors** | `^1.4.3` | Política CORS hacia `Promiedos-NBA-FrontEnd`. |
| **Kysely** | `^0.29.10` | Query builder SQL type-safe, migraciones (`Migrator`) y `CamelCasePlugin`. |
| **kysely-postgres-js** | `^5.1.0` | Dialecto Kysely sobre `postgres-js`. |
| **postgres (postgres-js)** | `^3.4.11` | Driver PostgreSQL asíncrono de alto rendimiento. |
| **Prettier** | `^3.10.3` | Formateo uniforme (`.prettierrc`). |

---

## 3. Estructura Real de Directorios y Archivos Clave

```text
Promiedos-NBA-BackEnd/
├── .agent/
│   ├── AGENTS.md                 # Esta guía operativa
│   └── skills/<skill>/SKILL.md   # 19 skills normativas atómicas
├── docs/
│   ├── code/                     # Arquitectura, dominio/DB, seguridad, API y ADRs
│   ├── tech/                     # Stack, Kysely/PostgreSQL, ingesta/caché y cloud
│   └── guides/                   # Setup, testing, convenciones, deploy y runbook
├── src/
│   ├── db/
│   │   ├── migrations/
│   │   │   └── 001_initial_schema.ts  # Migración inicial (teams, players, games, player_stats)
│   │   ├── index.ts              # Conexión Kysely + PostgresJSDialect + CamelCasePlugin
│   │   ├── migrate.ts            # Runner de migraciones Kysely Migrator
│   │   └── schema.ts             # Tipos Database, *Table, *Row, New*, *Update
│   └── index.ts                  # Entrypoint Elysia + CORS + GET /health
├── bun.lock                      # Lockfile de Bun
├── package.json
└── tsconfig.json
```

> **Carpetas planificadas y activas por dominio:** `src/app.ts` (`createApp()`), `src/routes/<dominio>/`, `src/services/`, `src/repositories/` (queries Kysely), `src/types/` (DTOs por dominio), `src/utils/`, `src/providers/`, `tests/integration/`.

---

## 4. Comandos Principales y Variables de Entorno

### Comandos `bun`
- `bun run dev` — Inicia Elysia con `bun --watch src/index.ts`.
- `bun run typecheck` — Valida tipos estrictos con `tsc --noEmit`.
- `bun run build` — Empaqueta para producción con `bun build src/index.ts --outdir dist --target bun`.
- `bun run start` — Arranca el build productivo (`bun run dist/index.js`).
- `bun run test` — Ejecuta la suite de tests con `bun test`.
- `bun run format` — Formatea `src/**/*.ts` con Prettier.
- `bun run lint` — Ejecuta ESLint sobre `src/**/*.ts`.
- `bun run db:migrate` — Ejecuta migraciones pendientes en PostgreSQL con Kysely `Migrator`.
- `bun run db:seed` — Carga liga NBA, temporada activa y 30 franquicias de forma idempotente.
- `bun run db:seed-history` — Carga archivo histórico completo (`src/db/history/`): jugadores/leyendas, `632` biografías (`player-bios.ts` + `player-bios-extra.ts`), premios, campeonatos NBA/ABA y sus `89` planteles, HOF, récords, efemérides, perfiles de club, crónicas, relocalizaciones, escudos, dorsales retirados, rivalidades, Top 3 leyendas y equipos icónicos.
- `bun run db:sync-photos` — Sincroniza `players.photo_url` desde ESPN, `nba_api` (`cdn.nba.com`) y el catálogo curado de leyendas (`player-photos.ts`).

### Variables de Entorno (`.env` — cargado automáticamente por Bun)
| Variable | Obligatoria | Valor por Defecto / Ejemplo | Notas |
|---|---|---|---|
| `DATABASE_URL` | ✅ Sí | `postgresql://postgres:password@localhost:5432/promiedos_nba` | Nunca commitear credenciales reales. |
| `PORT` | No | `3000` | Puerto HTTP del servidor Elysia. |
| `HOST` | No | `0.0.0.0` | Interfaz de escucha. |
| `CORS_ORIGIN` | ✅ Prod | `http://localhost:5173` | En producción usar lista blanca exacta, nunca `*`. |
| `NODE_ENV` | No | `development` / `production` | Controla logging y restricciones productivas. |

---

## 5. Reglas Arquitectónicas Fundamentales

1. **Dependencias Unidireccionales entre Capas:**
   - `src/routes/` (HTTP Layer) → `src/services/` (Service Layer) → `src/repositories/` (Repository Layer / Kysely) → `src/db/` (Data Layer).
   - **Prohibido** importar `kysely` o `src/db/` dentro de `src/routes/` o `src/services/`.
   - **Prohibido** acoplar `src/services/` o `src/repositories/` a objetos `Context` o respuestas HTTP de Elysia.
2. **HTTP & Routing (Elysia):**
   - Cada dominio NBA se registra como plugin `new Elysia({ prefix: '/api/<dominio>' })` con validación nativa mediante **TypeBox (`t`)**.
3. **Testing 1:1 (`test-enforcement`):**
   - Todo archivo en `src/services/` y `src/utils/` debe incluir su archivo hermano `<nombre>.spec.ts` ejecutado con `bun test`.
4. **Calidad y Zero-Noise (`code-quality`):**
   - Política estricta **Sin Comentarios** en código de producción (nombres autoexplicativos), prohibido `any`, prohibido código muerto y cumplimiento de SOLID/DRY.
   - `snake_case` obligatorio en tablas y columnas SQL; `camelCase` en TypeScript; `kebab-case` en nombres de archivo.
5. **Sincronización Documental (`readme-auto-sync`):**
   - Todo cambio estructural, de schema, endpoints, comandos o fase debe actualizar `README.md`, `.agent/AGENTS.md` y coordinar las actualizaciones correspondientes en `../Promiedos-NBA-FrontEnd/MANIFEST.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`.
6. **Prohibición del Navegador (`no-browser`):**
   - Está terminantemente prohibido invocar el subagente de navegador bajo cualquier circunstancia.

---

## 6. Catálogo Numerado de Skills

| # | Skill | Propósito | Archivo |
|---|---|---|---|
| 01 | `global-context` | Directriz maestra arquitectónica y flujo obligatorio de implementación | [SKILL.md](./skills/global-context/SKILL.md) |
| 02 | `global-skills` | Índice maestro de skills del BackEnd | [SKILL.md](./skills/global-skills/SKILL.md) |
| 03 | `skill-generator` | Estándar y plantilla para crear y registrar nuevas skills | [SKILL.md](./skills/skill-generator/SKILL.md) |
| 04 | `readme-auto-sync` | Sincronización de `README.md`, `.agent/AGENTS.md` y coordinación con `MANIFEST.md`/`ROADMAP.md` | [SKILL.md](./skills/readme-auto-sync/SKILL.md) |
| 05 | `code-quality` | SOLID, DRY, Type Safety, Zero-Noise y política Sin Comentarios | [SKILL.md](./skills/code-quality/SKILL.md) |
| 06 | `naming-conventions` | Convenciones de archivos, código TypeScript y SQL `snake_case` | [SKILL.md](./skills/naming-conventions/SKILL.md) |
| 07 | `bun` | Estándares de Bun runtime, `.env` nativo, ESM y no-blocking | [SKILL.md](./skills/bun/SKILL.md) |
| 08 | `elysia` | Arquitectura Elysia: plugins por dominio, TypeBox (`t`) y manejo de errores | [SKILL.md](./skills/elysia/SKILL.md) |
| 09 | `kysely` | Esquema Kysely, `CamelCasePlugin`, migraciones, índices y queries eficientes | [SKILL.md](./skills/kysely/SKILL.md) |
| 10 | `nba-domain` | Reglas de negocio NBA: stats, Stocks, temporadas, estados y multi-liga | [SKILL.md](./skills/nba-domain/SKILL.md) |
| 11 | `security` | CORS, headers OWASP, rate limiting, validación TypeBox y manejo de secretos | [SKILL.md](./skills/security/SKILL.md) |
| 12 | `observability` | Logging estructurado, health checks, request IDs y Sentry | [SKILL.md](./skills/observability/SKILL.md) |
| 13 | `test` | Estándares de testing unitario con `bun test`, AAA y mocking limpio | [SKILL.md](./skills/test/SKILL.md) |
| 14 | `test-enforcement` | Regla de cobertura 1:1 obligatoria en `src/services/` y `src/utils/` | [SKILL.md](./skills/test-enforcement/SKILL.md) |
| 15 | `test-structure` | Organización de unit tests en subcarpetas `tests/` por directorio | [SKILL.md](./skills/test-structure/SKILL.md) |
| 16 | `integration-testing` | Tests de integración HTTP (`app.handle(new Request(...))`) + PostgreSQL de test | [SKILL.md](./skills/integration-testing/SKILL.md) |
| 17 | `production-deploy` | Checklist y reglas de despliegue productivo con Bun, migraciones y rollback | [SKILL.md](./skills/production-deploy/SKILL.md) |
| 18 | `no-browser` | Prohibición absoluta del subagente del navegador en Promiedos-NBA | [SKILL.md](./skills/no-browser/SKILL.md) |
| 19 | `env-config` | Prohibición de hardcodear variables/URLs/fallbacks de entorno en código | [SKILL.md](./skills/env-config/SKILL.md) |
| 20 | `api-providers` | Contrato `NbaDataProvider`, `http-client.ts` resiliente, TypeBox y caché TTL | [SKILL.md](./skills/api-providers/SKILL.md) |
| 21 | `history-seeding` | Modularización de `src/db/history/`, resolución de FKs e idempotencia en `db:seed-history` | [SKILL.md](./skills/history-seeding/SKILL.md) |
| 22 | `file-size-and-modularization` | Límite blando `500` / duro `700` líneas y división modular de archivos extensos | [SKILL.md](./skills/file-size-and-modularization/SKILL.md) |
