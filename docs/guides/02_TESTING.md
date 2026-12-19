# 🧪 Estrategia de Testing y Auditoría — BackEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md)

---

## 1. Estado Real Actual (Fase 0)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `1` | `5` | `bun test` operativo (`src/utils/env.spec.ts`); dominio en **Fase 2** |
| **Integration Tests** | `0` | `0` | Pendiente de refactor `createApp()` + `app.handle(new Request(...))` en **Fase 1** |
| **E2E Tests** | `0` | `0` | Residen en `Promiedos-NBA-FrontEnd` (Playwright en **Fase 4**) |

> **Verificación disponible hoy (Fase 0):** `bun run typecheck` (`tsc --noEmit`), `bun run build` y `bun run format`.

---

## 2. Pirámide de Pruebas Objetivo

```mermaid
flowchart TB
    E2E["E2E (Playwright en FrontEnd)\nFlujos críticos usuario → UI → API → DB"]
    INT["Integration (bun test + app.handle(Request) + PostgreSQL Test)\nRutas reales, TypeBox, Kysely queries, códigos HTTP"]
    UNIT["Unit (bun test — Cobertura 1:1 obligatoria)\nsrc/services/*.spec.ts · src/utils/*.spec.ts · src/integrations/*.spec.ts"]

    E2E --- INT --- UNIT
```

### Reglas de Cobertura
- **Unit (1:1 obligatorio):** Cada archivo en `src/services/` y `src/utils/` exige su archivo hermano `<nombre>.spec.ts` en el mismo directorio (`test-enforcement`). Sin acceso a red ni DB real.
- **Integration:** Cada dominio en `src/routes/` tiene su suite en `tests/integration/<dominio>.integration.spec.ts` ejecutando `app.handle(new Request(...))` contra una base PostgreSQL aislada (`DATABASE_URL_TEST`).

---

## 3. Catálogo de Suites (Planificadas desde Fase 1)

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `health.integration.spec.ts` | `tests/integration/` | Integration | `GET /health` (`200 OK`) y headers CORS | ⬜ Fase 1 |
| `teams.integration.spec.ts` | `tests/integration/` | Integration | `GET /api/teams`, `/api/teams/:id`, `400`/`404` | ⬜ Fase 1 |
| `games.integration.spec.ts` | `tests/integration/` | Integration | `/today`, `/by-date`, `/:id`, validación de fechas | ⬜ Fase 1 |
| `players.integration.spec.ts` | `tests/integration/` | Integration | Paginación, filtros y detalle de jugador | ⬜ Fase 1 |
| `stats.integration.spec.ts` | `tests/integration/` | Integration | Líderes por métrica (`PPG`, `Stocks`, etc.) y stats | ⬜ Fase 2 |
| `history.integration.spec.ts` | `tests/integration/` | Integration | MVPs, campeones, Hall of Fame y All-Star | ⬜ Fase 2 |
| `*.spec.ts` (colocated) | `src/services/`, `src/utils/` | Unit | Fórmulas NBA, bordes `0` partidos, transformaciones | ⬜ Fase 1–3 |

---

## 4. Comandos de Ejecución

```bash
# Chequeo de tipos y build
bun run typecheck
bun run build

# Ejecutar toda la suite de tests con Bun
bun test

# Ejecutar solo unitarios o solo integración
bun test src/
bun test tests/integration/

# Cobertura
bun test --coverage
```
