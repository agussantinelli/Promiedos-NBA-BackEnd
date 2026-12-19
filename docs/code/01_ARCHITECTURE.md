# 🏛️ Arquitectura del BackEnd — Promiedos NBA

> **Documento:** `docs/code/01_ARCHITECTURE.md` · **Repositorio:** `Promiedos-NBA-BackEnd`

---

## 1. Visión de Capas y Flujo de Datos

`Promiedos-NBA-BackEnd` implementa una **arquitectura por capas liviana y unidireccional** sobre **Fastify v5**, **Drizzle ORM** y **PostgreSQL**. Su diseño prioriza el bajo overhead, la claridad de responsabilidades y la facilidad de testeo con `fastify.inject()`.

```mermaid
flowchart TD
    Client["Promiedos-NBA-FrontEnd (SvelteKit)\nHTTP / JSON"] --> Entry["src/index.ts / src/app.ts\nFastify v5 + Plugins (CORS, Helmet, RateLimit)"]
    Entry --> Routes["HTTP Layer — src/routes/<dominio>/\nValidación JSON Schema + Tipado + Serialización"]
    Routes --> Services["Service Layer — src/services/\nLógica de Dominio NBA + Cálculos + Caché"]
    Services --> Utils["Shared Utilities — src/utils/\nFormateo, fechas ET/UTC, fórmulas puras"]
    Services --> DB["Data Layer — src/db/\nDrizzle ORM (index.ts + schema.ts)"]
    Services -. "Fase 3" .-> Integrations["Integrations Layer — src/integrations/\nAdaptadores resilientes a APIs NBA externas"]
    DB --> PG[("PostgreSQL\nvia postgres-js")]
```

### Regla de Dependencias ("Encastre")

| Capa | Puede importar de | Prohibido importar de |
|---|---|---|
| `src/index.ts` | `src/app.ts`, `dotenv/config` | Consultas Drizzle directas |
| `src/routes/**` | `src/services/**`, tipos/schemas | `src/db/**` directamente (salvo `/health/ready` vía servicio) |
| `src/services/**` | `src/db/**`, `src/utils/**`, `src/integrations/**` | `fastify`, `FastifyRequest`, `FastifyReply` |
| `src/utils/**` | Solo funciones puras y tipos TS | `src/db/**`, `fastify`, estado global mutable |
| `src/db/**` | `drizzle-orm`, `postgres` | `src/routes/**`, `src/services/**` |

---

## 2. Árbol Real y Evolución Planificada

### Estado Actual Real (Fase 0)
```text
src/
├── db/
│   ├── index.ts        # Instancia cliente postgres-js y exporta db (Drizzle)
│   └── schema.ts       # Tablas iniciales: teams, players, games, player_stats
└── index.ts            # Instancia Fastify, registra @fastify/cors, expone GET /health y arranca listener
```

### Estructura Objetivo (Fases 1–3)
```text
src/
├── app.ts              # Factory buildApp() testeable con app.inject()
├── index.ts            # Bootstrapping del proceso, señales SIGTERM/SIGINT y listen()
├── db/
│   ├── index.ts        # Pool postgres-js + Drizzle client
│   ├── schema.ts       # Esquema relacional NBA / multi-liga
│   └── seed.ts         # Seeds idempotentes (30 franquicias + muestra)
├── routes/
│   ├── games/index.ts
│   ├── teams/index.ts
│   ├── players/index.ts
│   ├── stats/index.ts
│   └── history/index.ts
├── services/           # Lógica de negocio + tests colocated (*.spec.ts)
├── integrations/       # Clientes externos NBA resilientes (Fase 3)
└── utils/              # Helpers puros + tests colocated (*.spec.ts)
```

---

## 3. Ciclo de Vida del Servidor y de una Request

### Arranque del Proceso (`src/index.ts`)
1. `import 'dotenv/config'` carga variables de entorno locales.
2. Se construye la instancia de Fastify con logger Pino habilitado (`Fastify({ logger: true })`).
3. Se registran plugins transversales (`@fastify/cors`; en Fase 4 se suman `@fastify/helmet`, `@fastify/rate-limit` y error handler global).
4. Se registran rutas de salud (`/health`) y plugins de dominio (`/api/*`).
5. `app.listen({ port, host })` inicia la escucha HTTP (por defecto `0.0.0.0:3000`). Ante fallo fatal se registra el error y el proceso sale con código `1`.

### Ciclo de Vida de una Request HTTP (Fastify v5)
```mermaid
sequenceDiagram
    participant C as Cliente (SvelteKit)
    participant F as Fastify Core (CORS / RateLimit / Helmet)
    participant V as AJV Schema Validator
    participant R as Route Handler (src/routes)
    participant S as Service (src/services)
    participant D as Drizzle + PostgreSQL

    C->>F: GET /api/games/today
    F->>V: Validar params / querystring
    alt Inválido
        V-->>C: 400 Bad Request (JSON error)
    else Válido
        V->>R: Request tipado
        R->>S: Invocar función de dominio
        S->>D: Query parametrizada Drizzle
        D-->>S: Filas tipadas
        S-->>R: DTO de dominio
        R-->>C: 200 OK (JSON serializado)
    end
```

---

## 4. Relación con el Repositorio Hermano

El FrontEnd ([`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd)) consume exclusivamente los endpoints JSON de esta API desde sus `load` functions de SvelteKit (SSR y CSR) a través de `src/lib/services/`. La frontera entre ambos repositorios es estrictamente el contrato HTTP documentado en [`04_API_ENDPOINTS.md`](./04_API_ENDPOINTS.md).
