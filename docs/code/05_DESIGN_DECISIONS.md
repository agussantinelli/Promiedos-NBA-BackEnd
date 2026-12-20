# 📐 Registro de Decisiones de Arquitectura (ADRs)

> **Documento:** `docs/code/05_DESIGN_DECISIONS.md` · **Formato:** ADR numerado (`ADR-01`, `ADR-02`, ...)

---

## ADR-01 — Bun + Elysia como Runtime y Framework HTTP del BackEnd

- **Estado:** ✅ Aceptado (Implementado en Fase 0, reemplazando el scaffold inicial Node + Fastify)
- **Contexto:** Promiedos NBA es un proyecto orientado también a explorar tecnologías modernas de alto rendimiento. Estando en Fase 0 (~75 líneas de código), migrar desde Node + Fastify hacia **Bun + Elysia** tiene costo casi nulo y permite aprovechar TypeScript nativo, `bun test`, bundler integrado y validación TypeBox ergonómica.
- **Decisión:** Adoptar **Bun** (`1.5.0`) como runtime, gestor de paquetes (`bun.lock`), test runner y bundler, junto con **Elysia** (`^1.4.33`) y `@elysiajs/cors` (`^1.4.3`) como capa HTTP.
- **Consecuencias:** Cero necesidad de `tsx` o `dotenv`, tests integrados con `bun test` + `app.handle(new Request(...))`, e inferencia automática de tipos desde schemas TypeBox (`t`). Requiere imagen `oven/bun` (Docker) en plataformas PaaS que no traen Bun preinstalado.
- **Cómo revertir / extender:** Como toda lógica de negocio reside en `src/services/` sin importar tipos de Elysia, cambiar de framework HTTP solo afectaría `src/routes/` y `src/index.ts`.

---

## ADR-02 — Kysely + `kysely-postgres-js` sobre PostgreSQL

- **Estado:** ✅ Aceptado (Implementado en Fase 0, reemplazando Drizzle ORM)
- **Contexto:** El dominio NBA es fuertemente relacional (ligas → temporadas → equipos → jugadores → partidos → boxscores → premios) y exige consultas analíticas y agregaciones SQL complejas (rankings, promedios, CTEs, `Stocks`) con tipado estricto y máxima transparencia SQL.
- **Decisión:** Utilizar **PostgreSQL** como motor relacional, **Kysely** (`^0.29.10`) con `CamelCasePlugin` y `Migrator` integrado como query builder SQL type-safe, junto con **`kysely-postgres-js`** (`^5.1.0`) y **`postgres`** (`postgres-js ^3.4.11`).
- **Consecuencias:** Control total sobre el SQL generado, cero codegen en runtime, mapeo automático `snake_case` ↔ `camelCase`, migraciones en TypeScript puro (`src/db/migrations/`) y excelente desempeño sobre Bun.
- **Cómo revertir / extender:** Los queries están aislados en `src/services/` y los tipos en `src/db/schema.ts`; si en producción se migra de driver (ej. `pg` o serverless), solo cambia el dialecto en `src/db/index.ts`.

---

## ADR-03 — Arquitectura en Capas Unidireccional (`routes -> services -> db`)

- **Estado:** ✅ Aceptado (Normativo desde Fase 0)
- **Contexto:** Mantener tests rápidos y código desacoplado desde el primer día evita que el código HTTP se mezcle con queries SQL y cálculos estadísticos.
- **Decisión:** Separar estrictamente HTTP (`src/routes/`), Lógica de Dominio (`src/services/`), Utilidades puras (`src/utils/`) y Persistencia (`src/db/`). Prohibir queries Drizzle en rutas y objetos HTTP de Elysia en servicios.
- **Consecuencias:** Permite cobertura unitaria 1:1 en `src/services/` y `src/utils/` sin levantar PostgreSQL y tests de integración HTTP limpios con `app.handle(new Request(...))`.
- **Cómo revertir / extender:** Si un dominio crece en complejidad (ej. motor de ingesta en Fase 3), se puede añadir una capa de repositorio o adaptadores (`src/integrations/`) entre servicios y fuentes externas sin romper las rutas.

---

## ADR-04 — Estrategia Bi-Repositorio sin Duplicación de `MANIFEST.md` ni `ROADMAP.md`

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** El proyecto se compone de dos repositorios independientes (`Promiedos-NBA-BackEnd` y `Promiedos-NBA-FrontEnd`). Duplicar `MANIFEST.md` o `ROADMAP.md` en ambos generaría desincronización inevitable.
- **Decisión:** Mantener una única copia de `MANIFEST.md` y `ROADMAP.md` cubriendo ambos repositorios exclusivamente en `Promiedos-NBA-FrontEnd`, enlazados desde `README.md`, `.agent/AGENTS.md` y `readme-auto-sync` de `Promiedos-NBA-BackEnd`.
- **Consecuencias:** Una sola fuente de verdad estratégica y de fases para humanos y agentes IA, mientras cada repo conserva su propio `README.md`, `.agent/` y `docs/` técnicos.
- **Cómo revertir / extender:** Si en el futuro ambos repos se consolidan en un monorepo, `MANIFEST.md` y `ROADMAP.md` subirían a la raíz del monorepo sin cambiar su contenido.

---

## ADR-05 — Modelo de Datos Preparado para Expansión Multi-Liga

- **Estado:** ✅ Aceptado (Planificado en Fases 1 y 5)
- **Contexto:** Aunque el MVP está enfocado 100% en la NBA, la visión contempla sumar JJOO, EuroLeague, EuroBasket, Liga ACB, Liga Nacional Argentina y G League.
- **Decisión:** Diseñar la evolución de Fase 1 incorporando las entidades `leagues` y `seasons` y evitar hardcodear reglas exclusivamente NBA (como duración de cuartos de 12 min) en funciones genéricas.
- **Consecuencias:** Costo mínimo en Fase 1 a cambio de evitar migraciones destructivas cuando se active la Fase 5.
- **Cómo revertir / extender:** Cada nueva competición se añade como un registro en `leagues` con su adaptador de ingesta dedicado en `src/integrations/`.

---

## ADR-06 — Validación Nativa TypeBox (`t`) Integrada en Elysia

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** Elysia incluye TypeBox (`t`) como primera clase, unificando validación runtime, generación automática de tipos TypeScript y soporte opcional de OpenAPI/Swagger.
- **Decisión:** Usar `t` nativo de Elysia para validar `params`, `query`, `body` y `response` en lugar de mantener interfaces TS duplicadas o librerías externas.
- **Consecuencias:** Fuente única de verdad para contratos HTTP, menor código repetitivo y habilitación futura de `@elysiajs/openapi` o `@elysiajs/eden` sin reescribir rutas.
- **Cómo revertir / extender:** Si se requiere validar payloads externos complejos en `src/integrations/`, se pueden reutilizar schemas TypeBox directamente en los adaptadores.

---

## ADR-07: Arquitectura Híbrida de Proveedores NBA en Tiempo Real (Fase 4)
- **Estado:** Aceptada
- **Contexto:** Ningún proveedor gratuito individual cubre simultáneamente tiempo real sin delay, historial profundo y noticias sin límites estrictos (`balldontlie` free limita a `5 req/min` y restringe live; `API-NBA` free limita a `100 req/día`; `cdn.nba.com` ofrece feeds en vivo reales sin API key pero es no-documentado).
- **Decisión:** Desacoplar la ingesta mediante la interfaz [`NbaDataProvider`](../../src/integrations/nba-provider.ts), combinando `cdn.nba.com` (vivo/boxscores/broadcasters) detrás de `CacheStore` + PostgreSQL, `balldontlie` como respaldo/histórico y feeds RSS oficiales para `/api/news`.
- **Cómo revertir / extender:** Implementar un nuevo adaptador que cumpla `NbaDataProvider` sin modificar `src/services/` ni `src/routes/`.
