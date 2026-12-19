# 🧱 Stack Tecnológico del BackEnd

> **Documento:** `docs/tech/01_BACKEND_STACK.md` · **Fuente de verdad:** [`package.json`](../../package.json) y [`tsconfig.json`](../../tsconfig.json)

---

## 1. Dependencias de Producción (`dependencies`)

| Librería | Versión Exacta (`package.json`) | Rol en el Sistema |
|---|---|---|
| `fastify` | `^5.3.3` | Framework HTTP, sistema de plugins por dominio, validación JSON Schema (AJV) y logging Pino. |
| `@fastify/cors` | `^10.0.2` | Middleware oficial CORS para habilitar y restringir acceso desde `Promiedos-NBA-FrontEnd`. |
| `drizzle-orm` | `^0.44.0` | ORM / Query Builder SQL type-safe para PostgreSQL. |
| `postgres` | `^3.4.7` | Driver `postgres-js` nativo y eficiente para conexiones PostgreSQL. |
| `dotenv` | `^16.5.0` | Carga de variables de entorno locales desde `.env` al arranque del proceso. |

---

## 2. Dependencias de Desarrollo (`devDependencies`)

| Librería | Versión Exacta (`package.json`) | Rol en el Sistema |
|---|---|---|
| `typescript` | `^5.7.3` | Compilador TypeScript con modo estricto (`strict: true`). |
| `tsx` | `^4.19.3` | Ejecución directa de TypeScript en desarrollo (`tsx watch src/index.ts`). |
| `drizzle-kit` | `^0.31.0` | CLI para generar migraciones SQL, aplicarlas y abrir Drizzle Studio. |
| `@types/node` | `^22.10.7` | Tipos TypeScript para APIs de Node.js 22+. |
| `prettier` | `^3.4.2` | Formateador de código configurado vía `.prettierrc` (`singleQuote: true`, `trailingComma: "all"`). |

---

## 3. Dependencias Planificadas por Fase

| Librería | Fase | Propósito |
|---|---|---|
| `eslint` + `typescript-eslint` | Cierre Fase 0 | Habilitar el script `pnpm lint` ya declarado en `package.json`. |
| `vitest` + `@vitest/coverage-v8` | Fase 1 | Test runner unitario e integración (con `fastify.inject()`). |
| `@fastify/sensible` | Fase 1 | Helpers estándar de errores HTTP (`fastify.httpErrors`). |
| `@fastify/helmet` | Fase 4 | Headers de seguridad OWASP. |
| `@fastify/rate-limit` | Fase 4 | Protección contra abuso y rate limiting por IP. |
| `@sentry/node` | Fase 4 | Captura y trazabilidad de excepciones en producción. |

---

## 4. Configuración de Runtime y Compilación

- **Runtime:** Node.js `>= 22.x`, modo **ESM puro** (`"type": "module"` en `package.json`).
- **Compilación (`tsconfig.json`):**
  - `target`: `ES2022`
  - `module` / `moduleResolution`: `NodeNext` (requiere extensión `.js` en imports relativos TS, ej. `import * as schema from './schema.js'`).
  - `strict`: `true` (obligatorio; prohibido deshabilitar).
  - `rootDir`: `src` · `outDir`: `dist` (con `declaration`, `declarationMap`, `sourceMap`).
- **Gestor de paquetes:** `pnpm` (`pnpm-lock.yaml` versionado).

---

## 5. Scripts `package.json`

| Script | Comando Real | Estado |
|---|---|---|
| `dev` | `tsx watch src/index.ts` | ✅ Operativo |
| `build` | `tsc` | ✅ Operativo |
| `start` | `node dist/index.js` | ✅ Operativo |
| `format` | `prettier --write "src/**/*.ts"` | ✅ Operativo |
| `lint` | `eslint "{src}/**/*.ts" --fix` | ⚠️ Requiere instalar `eslint` (Fase 0) |
| `db:generate` | `drizzle-kit generate` | ✅ Operativo |
| `db:migrate` | `drizzle-kit migrate` | ✅ Operativo |
| `db:studio` | `drizzle-kit studio` | ✅ Operativo |
