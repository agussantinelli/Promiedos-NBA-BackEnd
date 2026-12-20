---
name: bun
description: Reglas y buenas prácticas obligatorias de Bun runtime, TypeScript nativo, variables de entorno, no-blocking y shutdown en Promiedos-NBA BackEnd.
---

# 🥟 Promiedos-NBA — Bun Runtime Standards

Directrices obligatorias para el runtime **Bun** en el BackEnd.

## 📏 Reglas Obligatorias

1. **Validación Fail-Fast de Entorno:** Bun carga `.env` automáticamente; nunca instalar `dotenv`. Toda lectura de entorno debe pasar por `loadEnv()` (`src/utils/env.ts`) al arranque para fallar rápido ante variables faltantes o inválidas.
2. **Async/Await y No-Blocking I/O:** Usar exclusivamente `async/await` y APIs asíncronas (`Bun.file`, `fetch` con `AbortSignal.timeout`, `postgres-js`). Prohibido `fs.*Sync` en handlers o servicios.
3. **Aprovechar APIs Nativas de Bun:** Preferir utilidades nativas (`import.meta.dir`, `Bun.file`, `Bun.password`, `bun:test`) antes de sumar dependencias npm redundantes.
4. **TypeScript Strict (`types: ["bun"]`):** `strict: true`, `noEmit: true` y `moduleResolution: "bundler"` validados con `bun run typecheck` (`tsc --noEmit`). Prohibido `any`.
5. **ESM Puro:** El proyecto usa `"type": "module"`. Usar exclusivamente `import/export`.
6. **Graceful Shutdown (Fase 1+):** En `src/index.ts`, capturar `SIGINT` y `SIGTERM` para cerrar el servidor HTTP y el pool PostgreSQL (`pgClient.end()`) ordenadamente.
7. **Tooling Nativo:** Usar `bun --watch` en desarrollo, `bun test` para testing y `bun build --target bun` para empaquetado productivo.

## ✅ Checklist de Verificación

- [ ] Sin `dotenv` ni `fs.*Sync` en código de request.
- [ ] `bun run typecheck`, `bun run lint` y `bun test` en verde.
