---
name: elysia
description: Reglas de arquitectura core para Elysia, plugins, schemas TypeBox y manejo de errores en Promiedos-NBA BackEnd.
---

# 🦊 Promiedos-NBA — Elysia Core Architecture

Directrices para construir la API REST de Promiedos-NBA usando **Elysia** sobre **Bun**.

## 🏗️ Estructura de Rutas

Cada dominio NBA se organiza en su propia carpeta bajo `src/routes/`:

```text
src/routes/
├── games/
│   └── index.ts     # GET /api/games/today, GET /api/games/:id, etc.
├── teams/
│   └── index.ts
├── players/
│   └── index.ts
├── stats/
│   └── index.ts
└── history/
    └── index.ts
```

## 📏 Reglas Obligatorias

1. **Plugin por dominio:** Definir cada grupo de rutas como una instancia `new Elysia({ prefix: '/api/<dominio>' })` y registrarla en `src/app.ts` con `.use(...)`.
2. **Schemas TypeBox (`t`):** Usar el builder `t` nativo de Elysia para validar `params`, `query`, `body` y `response`. No usar librerías externas de validación salvo necesidad justificada en ingesta externa.
3. **Handlers Livianos:** Los handlers solo extraen `params`/`query`, llaman a `src/services/` y retornan el resultado o delegan errores HTTP con `status(...)`.
4. **Sin Lógica SQL en Rutas:** Toda consulta Kysely reside exclusivamente en `src/services/`.
5. **Tipado Inferido:** Aprovechar la inferencia automática de Elysia desde los schemas `t` sin usar `any`.

## ✅ Checklist de Verificación

- [ ] Prefijo `/api/<dominio>` registrado con `.use(...)`.
- [ ] Todos los parámetros y queries validados con `t.Object(...)`.
- [ ] Cero imports de `src/db/` dentro de `src/routes/`.
