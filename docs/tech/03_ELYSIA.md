# 🦊 Elysia Framework — Promiedos NBA BackEnd

> **Documento:** `docs/tech/03_ELYSIA.md` · **Versión:** `elysia ^1.4.33` + `@elysiajs/cors ^1.4.3` · **Skill:** [`.agent/skills/elysia/SKILL.md`](../../.agent/skills/elysia/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Elysia** cumple el rol de **capa HTTP (Routing, Seguridad Perimetral, Validación y Contratos)** sobre Bun, reemplazando a **Express** o **Fastify**:

1. **Enrutamiento modular por dominio:** Monta los 7 plugins independientes (`teams`, `games`, `players`, `standings`, `stats`, `news`, `history`) dentro de `createApp()` en [`src/app.ts`](../../src/app.ts).
2. **Validación e inferencia única con TypeBox (`t`):** Valida `params`, `query` y respuestas en runtime compilando los schemas Ahead-of-Time (AoT) al arranque.
3. **Pipeline de seguridad y observabilidad:** Centraliza CORS, rate limiting (`429`), cabeceras OWASP, `x-request-id`, logging estructurado y captura `5xx` en Sentry.
4. **Contrato compartido end-to-end:** Exporta `export type App = ReturnType<typeof createApp>` en `src/app.ts` para habilitar tipado estricto con **Eden Treaty** desde `Promiedos-NBA-FrontEnd`.

### Ventajas concretas frente a Express / Fastify

| Aspecto | Express / Fastify clásico | **Elysia en Promiedos NBA** |
|---|---|---|
| **Runtime base** | `node:http` (`req`/`res` adaptados) | **`Bun.serve`** nativo sobre Web Standards (`Request`/`Response`) |
| **Validación y tipos** | Requiere librería externa (`zod`/`ajv`) + interfaces manuales | **TypeBox (`t`) integrado** con inferencia automática en handlers |
| **Testing HTTP de rutas** | Obliga a levantar servidor TCP o usar `supertest` | **`app.handle(new Request(...))`** en memoria sin abrir puertos |
| **Tipado FrontEnd–BackEnd** | Requiere OpenAPI codegen o clientes manuales | **Eden Treaty (`@elysiajs/eden`)** sobre el tipo `App` |

---

## 2. Regla Crítica: Method Chaining Continuo

El sistema de tipos de Elysia acumula inferencia en cada llamada (`.use()`, `.derive()`, `.onRequest()`, `.get()`, `.onError()`). Encadenar métodos sobre `new Elysia()` preserva los tipos de `requestId`, `startedAt`, `params` y `query` en toda la cadena, evitando romper la definición de `export type App = ReturnType<typeof createApp>`.

---

## 3. Arquitectura Real en `src/app.ts` y `src/routes/`

En [`src/app.ts`](../../src/app.ts), la factory `createApp(env, options)` desacopla la definición HTTP de `listen()` (`src/index.ts`) y permite inyectar `checkDbReady`, `rateLimit` y `sentryClient` en tests:

```text
src/routes/
├── games/index.ts      # /api/games/today, /by-date, /live, /:id
├── teams/index.ts      # /api/teams, /:id, /:id/recent-games, /:id/games, /:id/roster, /:id/stats, /:id/hall-of-fame, /:id/history, /:id/legends
├── players/index.ts    # /api/players, /:id, /:id/stats, /:id/history, /:id/awards, /:id/trajectory
├── standings/index.ts  # /api/standings, /api/standings/playoffs
├── stats/index.ts      # /api/stats/leaders, /api/stats/mvp-tracker
├── news/index.ts       # /api/news
└── history/index.ts    # /api/history/mvps, /champions, /palmares, /hall-of-fame, /all-star, /all-nba, /all-defensive, /fact-of-the-day, /stories, /stories/:slug, /iconic-squads
```

### Ciclo de Vida Real Implementado (`src/app.ts`)

| Hook / Endpoint | Responsabilidad real | Estado |
|---|---|---|
| `.use(cors(...))` | Lista blanca estricta desde `CORS_ORIGIN` (`true` en dev si `*`, lista exacta en prod). | ✅ Activo |
| `.onRequest(...)` | Genera/propaga `x-request-id` y aplica `createRateLimiter` sobre `/api/*`, devolviendo `429` + `Retry-After` + cabeceras OWASP antes del router. | ✅ Fase 14 |
| `.derive(...)` | Inyecta `requestId` y `startedAt` (`performance.now()`) al contexto tipado. | ✅ Activo |
| `.onAfterHandle(...)` | Inyecta cabeceras OWASP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security`), fallback CORS para SSR sin `Origin` y log de duración. | ✅ Fase 14 |
| `.onError(...)` | Inyecta cabeceras OWASP en errores, mapea `AppError` (`400`/`404`), `VALIDATION` (`400`), `NOT_FOUND` (`404`) y envía errores `500` a `@sentry/bun` sin exponer stack traces en producción. | ✅ Fase 14 |
| `GET /health` & `GET /health/ready` | Liveness básico (`/health`) y readiness con `SELECT 1` en PostgreSQL (`/health/ready` → `200` o `503`). | ✅ Fase 14 |

---

## 4. Testing HTTP sin Puertos (`app.handle`)

Los **5 archivos** en `tests/integration/` (`health`, `games`, `teams`, `players`, `stats`) ejecutan requests reales contra `createApp(...)` usando `app.handle(new Request(...))`. Por ejemplo, [`tests/integration/health.integration.spec.ts`](../../tests/integration/health.integration.spec.ts) valida cabeceras OWASP, `GET /health/ready` (`200` y `503`) y el corte `429` + `Retry-After` de rate limiting sin abrir puertos TCP.

---

## 5. Integración Activa con FrontEnd (Eden Treaty)

Desde la **Fase 4**, `Promiedos-NBA-FrontEnd` consume esta API mediante **Eden Treaty (`@elysiajs/eden`)** (`src/lib/api/client.ts` + `contract.ts`), logrando autocompletado de rutas y contratos tipados sin mantener generadores OpenAPI intermedios.
