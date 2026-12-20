---
name: elysia
description: Reglas y buenas prácticas obligatorias de Elysia (method chaining, plugins, TypeBox .model(), AoT, errores y testeo) en Promiedos-NBA BackEnd.
---

# 🦊 Promiedos-NBA — Elysia Core Architecture

Directrices obligatorias para construir la API REST de Promiedos-NBA usando **Elysia** sobre **Bun**.

## 🏗️ Estructura de Rutas

```text
src/routes/
├── games/index.ts     # GET /api/games/today, /by-date, /live, /:id
├── teams/index.ts     # GET /api/teams, /:id, /:id/stats
├── players/index.ts   # GET /api/players, /:id, /:id/stats
├── stats/index.ts     # GET /api/stats/leaders
└── history/index.ts   # GET /api/history/*
```

## 📏 Reglas Obligatorias

1. **Method Chaining Estricto:** Encadenar siempre `.use()`, `.get()`, `.post()`, `.onError()` de forma fluida sobre la instancia `Elysia`. **Prohibido** asignar rutas intermedias a variables separadas sin encadenar, ya que rompe la inferencia genérica de tipos de Elysia.
2. **Plugin por Dominio:** Definir cada grupo de rutas como `export const <dominio>Routes = new Elysia({ prefix: '/api/<dominio>' })...` y registrarlo en `src/app.ts` con `.use(...)`.
3. **Schemas TypeBox (`t`) Estáticos y `.model()`:**
   - Definir schemas `t.Object(...)` fuera de los handlers para que Elysia los compile AoT al arranque.
   - Reutilizar DTOs con `.model({ ... })` y extraer tipos para servicios con `typeof model.models.<name>.static`.
   - Usar `t.Numeric()` para coerción y validación de IDs/paginación en `params` y `query`.
4. **Handlers Livianos y Sin SQL:** Los handlers solo validan entrada, delegan a `src/services/` y retornan el DTO o `status(404, ...)`. Cero imports de `src/db/` en `src/routes/`.
5. **Manejo Global de Errores:** Centralizar errores de dominio y validación en `.onError(...)` global devolviendo respuestas JSON uniformes sin filtrar stack traces en producción.
6. **Exportar `App` Type:** Exportar `export type App = typeof app` en `src/app.ts` para habilitar testing tipado e integración futura opcional con Eden Treaty.

## ✅ Checklist de Verificación

- [ ] Encadenamiento fluido en todos los plugins y en `createApp()`.
- [ ] Todos los `params`, `query` y `body` validados con TypeBox (`t`) estático.
- [ ] Cero imports de `src/db/` en `src/routes/`.
