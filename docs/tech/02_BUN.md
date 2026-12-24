# 🥟 Bun Runtime & Tooling — Promiedos NBA BackEnd

> **Documento:** `docs/tech/02_BUN.md` · **Versión instalada:** `Bun 1.5.0` (`@types/bun ^1.5.0`) · **Skill:** [`.agent/skills/bun/SKILL.md`](../../.agent/skills/bun/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Bun** actúa como la plataforma única de ejecución, compilación, auditoría y testing del servidor, reemplazando el stack fragmentado tradicional de Node.js (`node` + `tsx` + `dotenv` + `jest`/`vitest` + `esbuild` + `npm-audit`):

1. **Runtime TypeScript nativo:** Ejecuta `src/index.ts`, `src/db/migrate.ts` y `src/db/seed-history.ts` directamente sin transpilación previa ni `tsx`/`ts-node`.
2. **Gestor de paquetes y auditoría:** `bun install` con lockfile binario `bun.lock` y verificación nativa de vulnerabilidades vía `bun audit`.
3. **Bundler productivo integrado:** `bun build src/index.ts --outdir dist --target bun` empaqueta la API completa en milisegundos para el arranque con `bun run start`.
4. **Test runner integrado (`bun:test`):** Ejecuta los **136 tests** (`31` archivos entre unitarios e integración HTTP) en pocos segundos sin dependencias externas.
5. **Carga nativa de `.env`:** Inyecta automáticamente las variables de `.env` al arranque, eliminando `dotenv`.

### Ventajas concretas frente a Node.js tradicional

| Dimensión | Stack Node.js Clásico | **Bun en Promiedos NBA** |
|---|---|---|
| **Ejecución TS y Scripts DB** | Requiere `tsx` / `ts-node` o compilar `dist/` antes de correr seeds | **Ejecución directa** (`bun run src/db/seed-history.ts`) |
| **Variables de entorno** | Requiere instalar y configurar `dotenv/config` | **Lectura nativa automática de `.env`** |
| **Suite de testing** | Instalar `jest`/`vitest`, `ts-jest` y mocks de timers | **`bun:test` integrado** con `mock` y `setSystemTime()` nativos |
| **Hot reload en desarrollo** | `nodemon` o `tsx watch` | **`bun --watch src/index.ts`** integrado |

---

## 2. Casos Reales en el Código Actual

1. **Validación Fail-Fast de Entorno ([`src/utils/env.ts`](../../src/utils/env.ts)):**
   - Aunque Bun carga `.env` automáticamente, ningún módulo lee `process.env` directamente. `loadEnv()` valida `DATABASE_URL`, `PORT`, `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`, `SENTRY_DSN`, `CORS_ORIGIN` (rechazando `*` o URLs inválidas en `production`) y las URLs externas de ESPN/RSS.
   - Cubierto 1:1 en [`src/utils/tests/env.spec.ts`](../../src/utils/tests/env.spec.ts).
2. **Determinismo de Fechas NBA (`setSystemTime`):**
   - En [`src/utils/tests/nba-date.spec.ts`](../../src/utils/tests/nba-date.spec.ts), `setSystemTime()` congela el reloj del sistema para verificar cambios de jornada en `America/Argentina/Buenos_Aires` alrededor de la medianoche UTC y años bisiestos sin flake.
3. **Resolución de Rutas para Migraciones (`import.meta.dir`):**
   - [`src/db/migrate.ts`](../../src/db/migrate.ts) resuelve `src/db/migrations/` mediante `import.meta.dir`, evitando inconsistencias de `process.cwd()` al ejecutar desde distintos directorios.
4. **Graceful Shutdown ([`src/index.ts`](../../src/index.ts)):**
   - Captura `SIGINT` y `SIGTERM` para limpiar el timer de sincronización en vivo (`clearInterval(syncTimer)`), detener Elysia (`await app.stop()`) y cerrar el pool PostgreSQL (`await getPgClient().end()`) sin cortar requests en vuelo.

---

## 3. Configuración TypeScript para Bun (`tsconfig.json`)

| Opción | Valor | Propósito |
|---|---|---|
| `target` / `module` | `ESNext` | Aprovechar soporte ESM nativo moderno de Bun. |
| `moduleResolution` | `bundler` | Imports limpios sin extensión `.js` obligatoria en `src/`. |
| `types` | `["bun"]` | Habilitar APIs globales (`Bun.env`, `Bun.file`, `import.meta.dir`). |
| `noEmit` | `true` | `tsc --noEmit` valida tipos; el empaquetado lo ejecuta `bun build`. |
| `strict` | `true` | Tipado estricto obligatorio (cero `any`). |

---

## 4. Buenas Prácticas Aplicadas

1. **No-Blocking I/O:** Todo acceso externo (`src/providers/http-client.ts`) usa `fetch` con `AbortSignal.timeout` y `async/await` sobre `postgres-js`.
2. **APIs Estándar Web:** `Request`, `Response`, `crypto.randomUUID()` y `URL` se comparten nativamente entre Bun, Elysia y los tests de integración.
3. **Imagen Productiva Liviana:** En producción se ejecuta `bun run dist/index.js` sobre la imagen oficial `oven/bun`.
