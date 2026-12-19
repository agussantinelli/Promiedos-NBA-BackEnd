# 🥟 Bun Runtime & Tooling — Promiedos NBA BackEnd

> **Documento:** `docs/tech/02_BUN.md` · **Versión instalada:** `Bun 1.5.0` (`@types/bun ^1.5.0`) · **Skill:** [`.agent/skills/bun/SKILL.md`](../../.agent/skills/bun/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Bun** actúa como la plataforma única de ejecución y tooling del servidor, reemplazando Node.js, `tsx`, `dotenv`, `pnpm` (en este repo) y un test runner externo:
1. **Runtime JavaScript/TypeScript nativo:** Ejecuta `.ts` directamente sin transpiladores externos (`tsx` eliminado).
2. **Gestor de paquetes:** `bun install` con lockfile `bun.lock`.
3. **Bundler productivo:** `bun build src/index.ts --outdir dist --target bun` (empaquetó 326 módulos en ~127ms en Fase 0).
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

## 3. Manejo Nativo de Variables de Entorno

Bun carga automáticamente `.env` (y `.env.local`, `.env.production`) al iniciar el proceso, por lo que no se utiliza `dotenv`.
- En `src/index.ts` y `src/db/index.ts` se leen vía `process.env.<VAR>` (o `Bun.env.<VAR>`).
- En `src/db/migrate.ts` se usa `import.meta.dir` nativo de Bun para resolver `src/db/migrations/` sin `fileURLToPath`.

---

## 4. Buenas Prácticas y Rendimiento

- **No-Blocking I/O:** Usar APIs asíncronas (`await`, `Bun.file`, `fetch`, `postgres-js`) para no bloquear el event loop.
- **Hot Reload en Desarrollo:** `bun --watch src/index.ts` (`bun run dev`) reinicia en milisegundos ante cambios.
- **Testing Determinista:** `bun:test` provee `describe`, `it`, `expect`, `mock` y `setSystemTime()` para congelar fechas al testear jornadas NBA (`today`, `by-date`).
- **Despliegue Cloud (Fase 4):** Ejecutar con la imagen oficial `oven/bun` (`bun run dist/index.js`).
