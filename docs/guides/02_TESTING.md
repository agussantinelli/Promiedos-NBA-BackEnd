# 🧪 Estrategia de Testing y Auditoría — BackEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`test-structure`](../../.agent/skills/test-structure/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md)

---

## 1. Estado Real Actual (Fases 0–15 completadas)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `26` | `114` | `bun test src/` en verde (`providers`, `repositories`, `services`, `utils` en subcarpetas `tests/`) |
| **Integration Tests** | `5` | `22` | `bun test tests/integration/` en verde (`health`, `teams`, `games`, `players`, `stats`) |
| **E2E Tests** | `0` (residen en FE) | `22` (`11` flujos) | Activo en `Promiedos-NBA-FrontEnd` (`pnpm test:e2e`, Fase 15 ✅) |

> **Verificación disponible:** `bun run typecheck` (`tsc --noEmit`), `bun run lint`, `bun run build`, `bun run format`, `bun test` (`136 pass, 0 fail`) y `bun audit` (`0` vulnerabilidades).

---

## 2. Pirámide de Pruebas Activa

```mermaid
flowchart TB
    E2E["E2E (Playwright CLI en FrontEnd — Fase 15 ✅)\n11 flujos críticos usuario → UI → API → DB (desktop + móvil)"]
    INT["Integration (bun test + app.handle(Request) + PostgreSQL)\nRutas reales, TypeBox, OWASP, rate limit 429, /health/ready, Kysely"]
    UNIT["Unit (bun test — Subcarpetas tests/)\nsrc/providers/tests/*.spec.ts · src/repositories/tests/*.spec.ts · src/services/tests/*.spec.ts · src/utils/tests/*.spec.ts"]

    E2E --- INT --- UNIT
```

### Reglas de Cobertura
- **Unit (1:1 obligatorio en `services/` y `utils/`):** Cada archivo en `src/services/` y `src/utils/` exige su test dentro de `tests/<nombre>.spec.ts` en el mismo directorio (`src/services/tests/`, `src/utils/tests/`), más suites en `src/providers/tests/` y `src/repositories/tests/`. Sin acceso a red ni DB real.
- **Integration:** Suites en `tests/integration/<dominio>.integration.spec.ts` ejecutando `app.handle(new Request(...))` contra `createApp()`.

---

## 3. Catálogo de Suites

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `health.integration.spec.ts` | `tests/integration/` | Integration | `GET /health`, `GET /health/ready` (`200`/`503`), `404`, CORS, OWASP headers y rate limit `429` | ✅ Activa (`5` tests) |
| `teams.integration.spec.ts` | `tests/integration/` | Integration | `GET /api/teams`, `/api/teams/:id`, `400`/`404` | ✅ Activa (`5` tests) |
| `games.integration.spec.ts` | `tests/integration/` | Integration | `/today`, `/by-date`, `/:id`, validación de fechas | ✅ Activa (`5` tests) |
| `players.integration.spec.ts` | `tests/integration/` | Integration | Paginación, filtros y detalle de jugador | ✅ Activa (`4` tests) |
| `stats.integration.spec.ts` | `tests/integration/` | Integration | Líderes por métrica (`PPG`, `Stocks`, etc.) y stats | ✅ Activa (`3` tests) |
| `src/*/tests/*.spec.ts` | `providers/`, `repositories/`, `services/`, `utils/` | Unit | Fórmulas NBA (`Stocks`), fechas AR, env, logger, rate limiter, Sentry, mappers, repos y servicios | ✅ Activa (`26` archivos / `114` tests) |

---

## 4. Comandos de Ejecución

```bash
# Chequeo de tipos, lint y auditoría
bun run typecheck
bun run lint
bun audit
bun run build

# Ejecutar toda la suite de tests con Bun (136 tests en 31 archivos)
bun test

# Ejecutar solo unitarios o solo integración
bun test src/
bun test tests/integration/

# Cobertura
bun test --coverage
```
