# 🤖 Promiedos-NBA BackEnd — Guía Maestra Operativa (AGENTS.md)

> **Punto de entrada obligatorio para agentes IA y desarrolladores.**
> Antes de modificar código o arquitectura, leé este documento junto con [`MANIFEST.md`](../MANIFEST.md), [`ROADMAP.md`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md) *(ubicado en `../Promiedos-NBA-FrontEnd/ROADMAP.md`)* y las skills específicas de tu tarea.

---

## 1. Descripción del Proyecto y Resumen de Etapas

**Promiedos-NBA BackEnd** es la API REST del ecosistema **Promiedos NBA** (repo hermano: [`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd)). Centraliza los resultados de la NBA, boxscores, estadísticas avanzadas (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`), datos históricos y fichas de franquicias en español, sobre una base preparada para escalar a múltiples ligas de baloncesto.

Este repositorio aloja `MANIFEST.md` para ambos repositorios, mientras que el plan maestro `ROADMAP.md` se ubica exclusivamente en `Promiedos-NBA-FrontEnd` e involucra ambos repos.

| Fase | Resumen | Estado |
|---|---|---|
| **Fase 0** | Fundación, scaffold Fastify + Drizzle, schema inicial, `.agent/` y `docs/` | 🟡 En progreso |
| **Fase 1** | Core NBA (`teams`, `games`, `players`), migraciones/seeds y setup de Vitest | ⬜ Pendiente |
| **Fase 2** | Estadísticas avanzadas, boxscores completos y archivo histórico | ⬜ Pendiente |
| **Fase 3** | Ingesta externa resiliente, partidos en vivo y capa de caché | ⬜ Pendiente |
| **Fase 4** | Hardening OWASP, observabilidad, E2E y despliegue productivo | ⬜ Pendiente |
| **Fase 5** | Expansión multi-liga (JJOO, EuroLeague, ACB, LNB, G League) | ⬜ Pendiente |

---

## 2. Stack Tecnológico

| Tecnología | Versión (`package.json`) | Rol en el Sistema |
|---|---|---|
| **Node.js** | `>= 22.x` (`@types/node ^22.10.7`) | Runtime JavaScript ESM (`"type": "module"`). |
| **TypeScript** | `^5.7.3` | Tipado estático estricto (`strict: true`, `moduleResolution: NodeNext`). |
| **Fastify** | `^5.3.3` | Framework HTTP, plugins por dominio, validación JSON Schema y Pino logger. |
| **@fastify/cors** | `^10.0.2` | Política CORS hacia `Promiedos-NBA-FrontEnd`. |
| **Drizzle ORM** | `^0.44.0` | Capa de persistencia y query builder SQL type-safe. |
| **postgres (postgres-js)** | `^3.4.7` | Driver PostgreSQL asíncrono de alto rendimiento. |
| **drizzle-kit** | `^0.31.0` | Generación y aplicación de migraciones SQL + Drizzle Studio. |
| **dotenv** | `^16.5.0` | Carga de variables de entorno desde `.env`. |
| **tsx** | `^4.19.3` | Runner de desarrollo con hot-reload (`tsx watch`). |
| **Prettier** | `^3.4.2` | Formateo uniforme (`.prettierrc`). |
| **pnpm** | `>= 9.x` | Gestor de paquetes oficial del repositorio. |

---

## 3. Estructura Real de Directorios y Archivos Clave

```text
Promiedos-NBA-BackEnd/
├── .agent/
│   ├── AGENTS.md                 # Esta guía operativa
│   └── skills/<skill>/SKILL.md   # 17 skills normativas atómicas
├── docs/
│   ├── code/                     # Arquitectura, dominio/DB, seguridad, API y ADRs
│   ├── tech/                     # Stack, Drizzle/PostgreSQL, ingesta/caché y cloud
│   └── guides/                   # Setup, testing, convenciones, deploy y runbook
├── src/
│   ├── db/
│   │   ├── index.ts              # Conexión Drizzle + postgres-js
│   │   └── schema.ts             # Esquema relacional único (teams, players, games, player_stats)
│   └── index.ts                  # Entrypoint Fastify v5 + CORS + GET /health
├── drizzle.config.ts             # Configuración de Drizzle Kit (dialect postgresql, out ./drizzle)
├── MANIFEST.md                   # Documento rector centralizado (ambos repos)
├── package.json
└── tsconfig.json
```

> **Carpetas planificadas desde Fase 1:** `src/app.ts` (`buildApp()`), `src/routes/<dominio>/`, `src/services/`, `src/utils/`, `src/integrations/`, `tests/integration/`.

---

## 4. Comandos Principales y Variables de Entorno

### Comandos `pnpm`
- `pnpm dev` — Inicia Fastify con `tsx watch src/index.ts`.
- `pnpm build` — Compila y valida tipos con `tsc` hacia `dist/`.
- `pnpm start` — Arranca el build productivo (`node dist/index.js`).
- `pnpm format` — Formatea `src/**/*.ts` con Prettier.
- `pnpm lint` — Ejecuta ESLint sobre `src/**/*.ts` *(pendiente instalar dependencia ESLint en cierre de Fase 0)*.
- `pnpm db:generate` — Genera migraciones SQL con Drizzle Kit.
- `pnpm db:migrate` — Ejecuta migraciones pendientes en PostgreSQL.
- `pnpm db:studio` — Abre Drizzle Studio.
- *Testing (desde Fase 1):* `pnpm test`, `pnpm test:unit`, `pnpm test:integration`.

### Variables de Entorno (`.env`)
| Variable | Obligatoria | Valor por Defecto / Ejemplo | Notas |
|---|---|---|---|
| `DATABASE_URL` | ✅ Sí | `postgresql://postgres:password@localhost:5432/promiedos_nba` | Nunca commitear credenciales reales. |
| `PORT` | No | `3000` | Puerto HTTP del servidor Fastify. |
| `HOST` | No | `0.0.0.0` | Interfaz de escucha. |
| `CORS_ORIGIN` | ✅ Prod | `http://localhost:5173` | En producción usar lista blanca exacta, nunca `*`. |
| `NODE_ENV` | No | `development` / `production` | Controla logging y restricciones productivas. |

---

## 5. Reglas Arquitectónicas Fundamentales

1. **Dependencias Unidireccionales entre Capas:**
   - `src/routes/` (HTTP Layer) → `src/services/` (Service Layer) → `src/db/` (Data Layer).
   - **Prohibido** ejecutar queries Drizzle directamente dentro de un route handler.
   - **Prohibido** acoplar `src/services/` a objetos `FastifyRequest` o `FastifyReply`.
2. **HTTP & Routing (Fastify v5):**
   - Cada dominio NBA se registra como plugin Fastify bajo prefijo `/api/<dominio>` con validación nativa mediante JSON Schema (`params`, `querystring`, `body`, `response`).
   - Handlers siempre tipados con generics de Fastify (`fastify.get<{ Params: ... }>`).
3. **Testing 1:1 (`test-enforcement`):**
   - Todo archivo en `src/services/` y `src/utils/` debe incluir su archivo hermano `<nombre>.spec.ts` en el mismo cambio (una vez instalado Vitest en Fase 1).
4. **Calidad y Zero-Noise (`code-quality`):**
   - Política estricta **Sin Comentarios** en código de producción (nombres autoexplicativos), prohibido `any`, prohibido código muerto y cumplimiento de SOLID/DRY.
   - `snake_case` obligatorio en tablas y columnas SQL; `camelCase` en TypeScript; `kebab-case` en nombres de archivo.
5. **Sincronización Documental (`readme-auto-sync`):**
   - Todo cambio estructural, de schema, endpoints, comandos o fase debe actualizar `README.md`, `MANIFEST.md`, `.agent/AGENTS.md` y coordinar los checkboxes correspondientes en `../Promiedos-NBA-FrontEnd/ROADMAP.md`.
6. **Prohibición del Navegador (`no-browser`):**
   - Está terminantemente prohibido invocar el subagente de navegador bajo cualquier circunstancia.

---

## 6. Catálogo Numerado de Skills

| # | Skill | Propósito | Archivo |
|---|---|---|---|
| 01 | `global-context` | Directriz maestra arquitectónica y flujo obligatorio de implementación | [SKILL.md](./skills/global-context/SKILL.md) |
| 02 | `global-skills` | Índice maestro de skills del BackEnd | [SKILL.md](./skills/global-skills/SKILL.md) |
| 03 | `skill-generator` | Estándar y plantilla para crear y registrar nuevas skills | [SKILL.md](./skills/skill-generator/SKILL.md) |
| 04 | `readme-auto-sync` | Sincronización de `README.md`, `MANIFEST.md`, `ROADMAP.md` y `AGENTS.md` | [SKILL.md](./skills/readme-auto-sync/SKILL.md) |
| 05 | `code-quality` | SOLID, DRY, Type Safety, Zero-Noise y política Sin Comentarios | [SKILL.md](./skills/code-quality/SKILL.md) |
| 06 | `naming-conventions` | Convenciones de archivos, código TypeScript y SQL `snake_case` | [SKILL.md](./skills/naming-conventions/SKILL.md) |
| 07 | `node` | Estándares de Node.js ESM, `async/await`, `dotenv` y no-blocking | [SKILL.md](./skills/node/SKILL.md) |
| 08 | `fastify` | Arquitectura Fastify v5: plugins, JSON schemas, tipado y manejo de errores | [SKILL.md](./skills/fastify/SKILL.md) |
| 09 | `drizzle` | Esquema Drizzle, migraciones, relaciones, índices y queries eficientes | [SKILL.md](./skills/drizzle/SKILL.md) |
| 10 | `nba-domain` | Reglas de negocio NBA: stats, Stocks, temporadas, estados y multi-liga | [SKILL.md](./skills/nba-domain/SKILL.md) |
| 11 | `security` | CORS, Helmet/OWASP, rate limiting, validación y manejo de secretos | [SKILL.md](./skills/security/SKILL.md) |
| 12 | `observability` | Pino logging estructurado, health checks, request IDs y Sentry | [SKILL.md](./skills/observability/SKILL.md) |
| 13 | `test` | Estándares de testing unitario con Vitest, AAA y mocking limpio | [SKILL.md](./skills/test/SKILL.md) |
| 14 | `test-enforcement` | Regla de cobertura 1:1 obligatoria en `src/services/` y `src/utils/` | [SKILL.md](./skills/test-enforcement/SKILL.md) |
| 15 | `integration-testing` | Tests de integración HTTP (`fastify.inject()`) + PostgreSQL de test | [SKILL.md](./skills/integration-testing/SKILL.md) |
| 16 | `production-deploy` | Checklist y reglas de despliegue productivo, migraciones y rollback | [SKILL.md](./skills/production-deploy/SKILL.md) |
| 17 | `no-browser` | Prohibición absoluta del subagente del navegador en Promiedos-NBA | [SKILL.md](./skills/no-browser/SKILL.md) |
