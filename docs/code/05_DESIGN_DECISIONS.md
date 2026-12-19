# 📐 Registro de Decisiones de Arquitectura (ADRs)

> **Documento:** `docs/code/05_DESIGN_DECISIONS.md` · **Formato:** ADR numerado (`ADR-01`, `ADR-02`, ...)

---

## ADR-01 — Fastify v5 como Framework HTTP

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** Promiedos NBA es una API REST read-heavy orientada a estadísticas y resultados en vivo que requiere baja latencia, validación estricta y tipado TypeScript sin el peso ni la rigidez de un framework monolítico (ej. NestJS).
- **Decisión:** Adoptar **Fastify v5** (`fastify ^5.3.3`) con arquitectura de plugins por dominio, Pino integrado como logger y validación JSON Schema nativa.
- **Consecuencias:** Arranque rápido, alto throughput, ecosistema oficial modular (`@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`) y tests HTTP sin red vía `fastify.inject()`.
- **Cómo revertir / extender:** Como toda lógica de negocio reside en `src/services/` sin importar tipos de Fastify, migrar de framework HTTP solo afectaría `src/routes/` y `src/index.ts`.

---

## ADR-02 — Drizzle ORM + `postgres-js` sobre PostgreSQL

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** El dominio NBA es fuertemente relacional (ligas → temporadas → equipos → jugadores → partidos → boxscores → premios) y exige consultas agregadas precisas sin la sobrecarga ni el paso de generación de cliente binario de Prisma.
- **Decisión:** Utilizar **PostgreSQL** como motor relacional, **Drizzle ORM** (`^0.44.0`) como capa SQL type-safe y **`postgres`** (`postgres-js ^3.4.7`) como driver, con `drizzle-kit` para migraciones.
- **Consecuencias:** Control total sobre el SQL generado, cero codegen en runtime, tipado inferido directamente desde `src/db/schema.ts` y excelente desempeño en serverless o contenedores.
- **Cómo revertir / extender:** Los queries están aislados en `src/services/` y el esquema en `src/db/schema.ts`; se puede dividir `schema.ts` en archivos por dominio re-exportados desde `src/db/schema/index.ts` cuando supere ~300 líneas.

---

## ADR-03 — Arquitectura en Capas Unidireccional (`routes -> services -> db`)

- **Estado:** ✅ Aceptado (Normativo desde Fase 0)
- **Contexto:** Mantener tests rápidos y código desacoplado desde el primer día evita que el código HTTP se mezcle con queries SQL y cálculos estadísticos.
- **Decisión:** Separar estrictamente HTTP (`src/routes/`), Lógica de Dominio (`src/services/`), Utilidades puras (`src/utils/`) y Persistencia (`src/db/`). Prohibir queries Drizzle en rutas y objetos Fastify en servicios.
- **Consecuencias:** Permite cobertura unitaria 1:1 en `src/services/` y `src/utils/` sin levantar PostgreSQL y tests de integración HTTP limpios con `fastify.inject()`.
- **Cómo revertir / extender:** Si un dominio crece en complejidad (ej. motor de ingesta en Fase 3), se puede añadir una capa de repositorio (`src/repositories/`) o adaptadores (`src/integrations/`) entre servicios y fuentes externas sin romper las rutas.

---

## ADR-04 — Estrategia Bi-Repositorio sin Duplicación de `MANIFEST.md` ni `ROADMAP.md`

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** El proyecto se compone de dos repositorios independientes (`Promiedos-NBA-BackEnd` y `Promiedos-NBA-FrontEnd`). Duplicar `MANIFEST.md` o `ROADMAP.md` en ambos generaría desincronización inevitable.
- **Decisión:** Mantener una única copia de cada documento estratégico cubriendo ambos repositorios: `MANIFEST.md` en `Promiedos-NBA-BackEnd` y `ROADMAP.md` exclusivamente en `Promiedos-NBA-FrontEnd`, enlazados mutuamente desde `README.md`, `.agent/AGENTS.md` y `readme-auto-sync`.
- **Consecuencias:** Una sola fuente de verdad estratégica y de fases para humanos y agentes IA, mientras cada repo conserva su propio `README.md`, `.agent/` y `docs/` técnicos.
- **Cómo revertir / extender:** Si en el futuro ambos repos se consolidan en un monorepo (ej. pnpm workspaces), `MANIFEST.md` y `ROADMAP.md` subirían a la raíz del monorepo sin cambiar su contenido.

---

## ADR-05 — Modelo de Datos Preparado para Expansión Multi-Liga

- **Estado:** ✅ Aceptado (Planificado en Fases 1 y 5)
- **Contexto:** Aunque el MVP está enfocado 100% en la NBA, la visión contempla sumar JJOO, EuroLeague, EuroBasket, Liga ACB, Liga Nacional Argentina y G League.
- **Decisión:** Diseñar la evolución de Fase 1 incorporando las entidades `leagues` y `seasons` y evitar hardcodear reglas exclusivamente NBA (como duración de cuartos de 12 min) en funciones genéricas.
- **Consecuencias:** Costo mínimo en Fase 1 a cambio de evitar migraciones destructivas cuando se active la Fase 5.
- **Cómo revertir / extender:** Cada nueva competición se añade como un registro en `leagues` con su adaptador de ingesta dedicado en `src/integrations/`.

---

## ADR-06 — Validación Nativa JSON Schema en Fastify

- **Estado:** ✅ Aceptado (Normativo desde Fase 0)
- **Contexto:** Fastify incluye AJV para validación y `fast-json-stringify` para serialización optimizada cuando se definen JSON Schemas en las rutas.
- **Decisión:** Usar JSON Schema nativo de Fastify para validar `params`, `querystring` y `body` en lugar de añadir librerías externas de validación salvo necesidad justificada (ej. validación compleja de payloads externos en ingesta de Fase 3).
- **Consecuencias:** Menor cantidad de dependencias, respuestas `400` estandarizadas automáticamente y mejor rendimiento de serialización.
- **Cómo revertir / extender:** Si se requiere compartir schemas entre validación HTTP y payloads externos complejos, puede incorporarse un type provider oficial (`fastify-type-provider-typebox` o `zod`) mediante una ADR de actualización.
