# 🧱 Stack Tecnológico del BackEnd

> **Documento:** `docs/tech/01_BACKEND_STACK.md` · **Fuente de verdad:** [`package.json`](../../package.json) y [`tsconfig.json`](../../tsconfig.json)

---

## 1. Dependencias de Producción (`dependencies`)

| Librería | Versión (`package.json`) | Rol en el Sistema | Ventaja Clave |
|---|---|---|---|
| `elysia` | `^1.4.33` | Framework HTTP sobre Bun con validación TypeBox (`t`) e inferencia automática de tipos. | Compilación AoT, `app.handle()` sin puertos y contrato tipado para Eden Treaty. |
| `@elysiajs/cors` | `^1.4.3` | Política CORS hacia `Promiedos-NBA-FrontEnd`. | Lista blanca estricta validada al arranque en producción. |
| `@sentry/bun` | `^11.29.0` | Captura de excepciones `5xx` en producción (`src/utils/sentry.ts`). | Telemetría nativa para Bun activada condicionalmente por `SENTRY_DSN`. |
| `kysely` | `^0.29.10` | Query builder SQL type-safe, migraciones (`Migrator`) y `CamelCasePlugin`. | Control SQL total en agregaciones NBA (`Stocks`, `PPG`) sin codegen ni runtime pesado. |
| `kysely-postgres-js` | `^5.1.0` | Dialecto Kysely para `postgres-js`. | Integración directa y liviana sobre `postgres`. |
| `postgres` | `^3.4.11` | Driver `postgres-js` asíncrono para PostgreSQL. | Pipelining rápido y cero binarios nativos externos en Bun. |

---

## 2. Dependencias de Desarrollo (`devDependencies`)

| Librería | Versión (`package.json`) | Rol en el Sistema |
|---|---|---|
| `typescript` | `^5.9.3` | Verificación estática de tipos (`tsc --noEmit`). |
| `@types/bun` | `^1.5.0` | Definiciones TypeScript para las APIs nativas de Bun. |
| `eslint` | `^10.17.0` | Análisis estático de reglas y calidad (`bun run lint`). |
| `typescript-eslint` | `^8.76.0` | Reglas TypeScript estrictas integradas en `eslint.config.mjs`. |
| `prettier` | `^3.10.3` | Formateo uniforme vía `.prettierrc` (`singleQuote: true`, `trailingComma: "all"`). |

---

## 3. Configuración de Runtime y Compilación

- **Runtime:** **Bun `>= 1.5.0`** con carga automática de `.env`, modo **ESM puro** (`"type": "module"`).
- **Compilación y Typecheck (`tsconfig.json`):**
  - `target` / `module`: `ESNext`
  - `moduleResolution`: `bundler`
  - `types`: `["bun"]`
  - `strict`: `true` · `noEmit`: `true` (el empaquetado a `dist/` lo realiza `bun build src/index.ts --outdir dist --target bun`).
- **Gestor de paquetes:** `bun` (`bun.lock` versionado) con auditoría de seguridad integrada (`bun audit`).

---

## 4. Scripts `package.json`

| Script | Comando Real | Propósito |
|---|---|---|
| `dev` | `bun --watch src/index.ts` | Servidor local con recarga instantánea al guardar cambios. |
| `build` | `bun build src/index.ts --outdir dist --target bun` | Empaquetado productivo optimizado para Bun. |
| `typecheck` | `tsc --noEmit` | Validación estricta de tipos en todo el proyecto. |
| `start` | `bun run dist/index.js` | Ejecución del artefacto compilado en producción. |
| `test` | `bun test` | Suite unitaria e integración (`136` tests en `31` archivos). |
| `lint` | `eslint "src/**/*.ts"` | Verificación de reglas ESLint sin modificar archivos. |
| `lint:fix` | `eslint "src/**/*.ts" --fix` | Corrección automática de hallazgos ESLint. |
| `format` | `prettier --write "src/**/*.ts" "tests/**/*.ts"` | Formateo completo de código fuente y tests. |
| `format:check` | `prettier --check "src/**/*.ts" "tests/**/*.ts"` | Validación de formato en CI. |
| `db:migrate` | `bun run src/db/migrate.ts` | Ejecuta migraciones Kysely pendientes (`001`–`014`). |
| `db:seed` | `bun run src/db/seed.ts` | Seeding maestro idempotente de liga, temporada y 30 franquicias. |
| `db:seed-history` | `bun run src/db/seed-history.ts` | Seeding histórico NBA/ABA (`src/db/seeders/*`: `632` bios, `89` planteles, crónicas y leyendas). |
| `db:sync-photos` | `bun run src/db/sync-player-photos.ts` | Sincroniza `players.photo_url` desde ESPN, `cdn.nba.com` y catálogo curado. |
