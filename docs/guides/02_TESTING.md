# 🧪 Estrategia de Testing y Auditoría — BackEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md)

---

## 1. Estado Real Actual (Fase 3 completada)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `11` | `50` | `bun test src/` en verde (`repositories`, `services`, `utils` en subcarpetas `tests/`) |
| **Integration Tests** | `4` | `16` | `bun test tests/integration/` en verde (`health`, `teams`, `games`, `players`) |
| **E2E Tests** | `0` | `0` | Residen en `Promiedos-NBA-FrontEnd` (Playwright en **Fase 14**) |

> **Verificación disponible hoy:** `bun run typecheck` (`tsc --noEmit`), `bun run lint`, `bun run build` y `bun run format`.

---

## 2. Pirámide de Pruebas Objetivo

```mermaid
flowchart TB
    E2E["E2E (Playwright en FrontEnd — Fase 14)\nFlujos críticos usuario → UI → API → DB"]
    INT["Integration (bun test + app.handle(Request) + PostgreSQL Test)\nRutas reales, TypeBox, Kysely queries, códigos HTTP"]
    UNIT["Unit (bun test — Cobertura 1:1 en subcarpetas tests/)\nsrc/repositories/tests/*.spec.ts · src/services/tests/*.spec.ts · src/utils/tests/*.spec.ts"]

    E2E --- INT --- UNIT
```

### Reglas de Cobertura
- **Unit (1:1 obligatorio):** Cada archivo en `src/services/` y `src/utils/` exige su test dentro de `tests/<nombre>.spec.ts` en el mismo directorio (`src/services/tests/`, `src/utils/tests/`). Sin acceso a red ni DB real.
- **Integration:** Cada dominio en `src/routes/` tiene su suite en `tests/integration/<dominio>.integration.spec.ts` ejecutando `app.handle(new Request(...))` contra una base PostgreSQL aislada (`DATABASE_URL_TEST`).

---

## 3. Catálogo de Suites (Planificadas desde Fase 1)

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `health.integration.spec.ts` | `tests/integration/` | Integration | `GET /health` (`200 OK`), `404` y headers CORS | ✅ Fase 2 |
| `teams.integration.spec.ts` | `tests/integration/` | Integration | `GET /api/teams`, `/api/teams/:id`, `400`/`404` | ✅ Fase 2 |
| `games.integration.spec.ts` | `tests/integration/` | Integration | `/today`, `/by-date`, `/:id`, validación de fechas | ✅ Fase 2 |
| `players.integration.spec.ts` | `tests/integration/` | Integration | Paginación, filtros y detalle de jugador | ✅ Fase 2 |
| `stats.integration.spec.ts` | `tests/integration/` | Integration | Líderes por métrica (`PPG`, `Stocks`, etc.) y stats | ⬜ Fase 2 |
| `history.integration.spec.ts` | `tests/integration/` | Integration | MVPs, campeones, Hall of Fame y All-Star | ⬜ Fase 8 |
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
