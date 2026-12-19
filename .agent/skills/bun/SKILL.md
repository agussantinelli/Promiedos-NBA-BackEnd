---
name: bun
description: Buenas prácticas de Bun runtime, TypeScript nativo, variables de entorno y no-blocking en Promiedos-NBA BackEnd.
---

# 🥟 Promiedos-NBA — Bun Runtime Standards

Directrices para el runtime **Bun** en el BackEnd.

## 📏 Reglas Obligatorias

1. **Async/Await:** Uso obligatorio de `async/await` para todas las operaciones asíncronas.
2. **Variables de Entorno Nativas:** Bun carga `.env` automáticamente; acceder vía `process.env` o `Bun.env` sin instalar `dotenv`.
3. **No Blocking:** Evitar operaciones síncronas que bloqueen el event loop; usar APIs asíncronas (`Bun.file`, `fetch`, `postgres-js`).
4. **TypeScript Strict:** `strict: true` en `tsconfig.json` (`types: ["bun"]`) validado con `bun run typecheck` (`tsc --noEmit`).
5. **ESM Puro:** El proyecto usa `"type": "module"` con `moduleResolution: "bundler"`. Usar exclusivamente `import/export`.
6. **Tooling Nativo:** Usar `bun --watch` en desarrollo, `bun test` para testing y `bun build --target bun` para empaquetado productivo.
