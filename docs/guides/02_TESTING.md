# 🧪 Estrategia de Testing y Auditoría — BackEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md)

---

## 1. Estado Real Actual (Fase 0)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `0` | `0` | Pendiente de instalar **Vitest** al inicio de **Fase 1** |
| **Integration Tests** | `0` | `0` | Pendiente de refactor `buildApp()` + Vitest en **Fase 1** |
| **E2E Tests** | `0` | `0` | Residen en `Promiedos-NBA-FrontEnd` (Playwright en **Fase 4**) |

> **Verificación estática disponible hoy (Fase 0):** `pnpm build` (`tsc --strict`) y `pnpm format`.

---

## 2. Pirámide de Pruebas Objetivo

```mermaid
flowchart TB
    E2E["E2E (Playwright en FrontEnd)\nFlujos críticos usuario → UI → API → DB"]
    INT["Integration (Vitest + fastify.inject + PostgreSQL Test)\nRutas reales, JSON Schema, Drizzle queries, códigos HTTP"]
    UNIT["Unit (Vitest — Cobertura 1:1 obligatoria)\nsrc/services/*.spec.ts · src/utils/*.spec.ts · src/integrations/*.spec.ts"]

    E2E --- INT --- UNIT
```

### Reglas de Cobertura
- **Unit (1:1 obligatorio):** Cada archivo en `src/services/` y `src/utils/` exige su archivo hermano `<nombre>.spec.ts` en el mismo directorio (`test-enforcement`). Sin acceso a red ni DB real.
- **Integration:** Cada dominio en `src/routes/` tiene su suite en `tests/integration/<dominio>.integration.spec.ts` ejecutando `app.inject()` contra una base PostgreSQL aislada (`DATABASE_URL_TEST`).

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

## 4. Comandos de Ejecución y Auditoría de Vulnerabilidades

### Comandos actuales (Fase 0)
```bash
# Validación de tipos TypeScript estricta
pnpm build

# Auditoría de vulnerabilidades en dependencias
pnpm audit

# Auditoría enfocada solo a dependencias de producción
pnpm audit --prod
```

### Comandos objetivo (a agregar en `package.json` al inicio de Fase 1)
```bash
pnpm test                # Ejecuta toda la suite Vitest
pnpm test:unit           # Solo tests unitarios (src/**/*.spec.ts)
pnpm test:integration    # Solo integración (tests/integration/**/*.spec.ts)
pnpm test:coverage       # Genera reporte de cobertura V8
```
