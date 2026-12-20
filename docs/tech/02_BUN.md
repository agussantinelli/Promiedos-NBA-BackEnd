# 🥟 Bun Runtime & Tooling — Promiedos NBA BackEnd

> **Documento:** `docs/tech/02_BUN.md` · **Versión instalada:** `Bun 1.5.0` (`@types/bun ^1.5.0`) · **Skill:** [`.agent/skills/bun/SKILL.md`](../../.agent/skills/bun/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Bun** actúa como la plataforma única de ejecución y tooling del servidor, reemplazando Node.js, `tsx`, `dotenv`, `pnpm` (en este repo) y un test runner externo:
1. **Runtime JavaScript/TypeScript nativo:** Ejecuta `.ts` directamente sin transpiladores externos (`tsx` eliminado).
2. **Gestor de paquetes:** `bun install` con lockfile `bun.lock`.
3. **Bundler productivo:** `bun build src/index.ts --outdir dist --target bun` (empaquetó 327 módulos en ~140ms en Fase 0).
4. **Test runner integrado:** `bun test` (`bun:test`) para suites unitarias 1:1 y de integración sin instalar Vitest ni Jest.
5. **Carga nativa de entorno:** Lee `.env` automáticamente al arranque, eliminando la dependencia `dotenv`.

---

## 2. Configuración TypeScript para Bun (`tsconfig.json`)

| Opción | Valor | Propósito |
|---|---|---|
| `target` / `module` | `ESNext` | Aprovechar soporte ESM nativo moderno de Bun. |
| `moduleResolution` | `bundler` | Imports limpios sin extensión `.js` obligatoria en `src/`. |
| `types` | `["bun"]` | Habilitar APIs globales (`Bun.env`, `Bun.file`, `import.meta.dir`). |
| `noEmit` | `true` | `tsc --noEmit` valida tipos; el empaquetado lo ejecuta `bun build`. |
| `strict` | `true` | Tipado estricto obligatorio (cero `any`). |

---

## 3. Validación Fail-Fast de Entorno (`src/utils/env.ts`)

Bun carga `.env` automáticamente, pero nunca se debe consumir `process.env` sin validar. Desde Fase 0, `src/utils/env.ts` valida `DATABASE_URL`, `PORT`, `HOST`, `NODE_ENV` y `CORS_ORIGIN` al arranque (y prohíbe `CORS_ORIGIN=*` en `production`), con cobertura 1:1 en `src/utils/env.spec.ts`.

---

## 4. Buenas Prácticas de Runtime y Rendimiento

1. **Schemas y Compilación AoT:** Definir constantes, rutas y schemas TypeBox fuera de los handlers para que JavaScriptCore (motor de Bun) y Elysia los optimicen al arranque, no por request.
2. **No-Blocking I/O:** Usar exclusivamente `async/await` y APIs asíncronas (`Bun.file`, `fetch` con `AbortSignal.timeout`, `postgres-js`). Evitar `fs.readFileSync` en runtime.
3. **APIs Nativas antes de Dependencias:** Aprovechar `import.meta.dir` (usado en `src/db/migrate.ts`), `Bun.file`, `Bun.password` y `bun:test` antes de añadir librerías externas.
4. **Testing Determinista (`bun:test`):** Usar `describe`, `it`, `expect`, `mock` y `setSystemTime()` para congelar fechas al testear jornadas NBA (`today`, `by-date`).
5. **Graceful Shutdown (Fase 1+):** Capturar `SIGINT` / `SIGTERM` en `src/index.ts` para cerrar el servidor HTTP y el pool PostgreSQL (`await pgClient.end()`) sin cortar requests en vuelo.
6. **Hot Reload y Deploy:** `bun --watch src/index.ts` en desarrollo; imagen oficial `oven/bun` (`bun run dist/index.js`) en producción.
