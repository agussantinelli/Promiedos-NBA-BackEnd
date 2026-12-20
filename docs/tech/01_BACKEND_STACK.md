# 🧱 Stack Tecnológico del BackEnd

> **Documento:** `docs/tech/01_BACKEND_STACK.md` · **Fuente de verdad:** [`package.json`](../../package.json) y [`tsconfig.json`](../../tsconfig.json)

---

## 1. Dependencias de Producción (`dependencies`)

| Librería | Versión Exacta (`package.json`) | Rol en el Sistema |
|---|---|---|
| `elysia` | `^1.4.33` | Framework HTTP sobre Bun con validación TypeBox (`t`) e inferencia automática de tipos. |
| `@elysiajs/cors` | `^1.4.3` | Plugin oficial CORS para habilitar y restringir acceso desde `Promiedos-NBA-FrontEnd`. |
| `kysely` | `^0.29.10` | Query builder SQL type-safe, migraciones (`Migrator`) y `CamelCasePlugin`. |
| `kysely-postgres-js` | `^5.1.0` | Dialecto Kysely para `postgres-js`. |
| `postgres` | `^3.4.11` | Driver `postgres-js` nativo y eficiente para conexiones PostgreSQL. |

---

## 2. Dependencias de Desarrollo (`devDependencies`)

| Librería | Versión Exacta (`package.json`) | Rol en el Sistema |
|---|---|---|
| `typescript` | `^5.9.3` | Verificación estática de tipos (`tsc --noEmit`). |
| `@types/bun` | `^1.5.0` | Definiciones TypeScript para las APIs nativas de Bun. |
| `prettier` | `^3.10.3` | Formateo de código configurado vía `.prettierrc` (`singleQuote: true`, `trailingComma: "all"`). |

---

## 3. Dependencias Planificadas por Fase

| Librería | Fase | Propósito |
|---|---|---|
| `eslint` + `typescript-eslint` | Cierre Fase 0 | Habilitar el script `bun run lint` ya declarado en `package.json`. |
| `@elysiajs/openapi` | Fase 1 / 2 | Documentación interactiva OpenAPI generada desde TypeBox (opcional). |
| `pino` o `@bogeychan/elysia-logger` | Fase 1 / 4 | Logging JSON estructurado en producción. |
| `elysia-rate-limit` | Fase 4 | Protección contra abuso y rate limiting por IP. |
| `@sentry/bun` | Fase 4 | Captura y trazabilidad de excepciones en producción. |

---

## 4. Configuración de Runtime y Compilación

- **Runtime:** **Bun `>= 1.5.0`** con carga automática de `.env`, modo **ESM puro** (`"type": "module"`).
- **Compilación y Typecheck (`tsconfig.json`):**
  - `target` / `module`: `ESNext`
  - `moduleResolution`: `bundler`
  - `types`: `["bun"]`
  - `strict`: `true` · `noEmit`: `true` (el empaquetado a `dist/` lo realiza `bun build src/index.ts --outdir dist --target bun`).
- **Gestor de paquetes:** `bun` (`bun.lock` versionado).

---

## 5. Scripts `package.json`

| Script | Comando Real | Estado |
|---|---|---|
| `dev` | `bun --watch src/index.ts` | ✅ Operativo |
| `build` | `bun build src/index.ts --outdir dist --target bun` | ✅ Operativo |
| `typecheck` | `tsc --noEmit` | ✅ Operativo |
| `start` | `bun run dist/index.js` | ✅ Operativo |
| `test` | `bun test` | ✅ Operativo (0 tests en Fase 0) |
| `format` | `prettier --write "src/**/*.ts"` | ✅ Operativo |
| `lint` | `eslint "{src}/**/*.ts" --fix` | ⚠️ Requiere instalar `eslint` (Fase 0) |
| `db:migrate` | `bun run src/db/migrate.ts` | ✅ Operativo |
| `db:seed` | `bun run src/db/seed.ts` | ✅ Operativo |
