---
name: file-size-and-modularization
description: Límite blando de 500 líneas y límite duro de 700 líneas por archivo de código, con reglas de modularización para proveedores, repositorios, servicios y seeds en Promiedos-NBA BackEnd.
---

# 🧩 Promiedos-NBA BackEnd — Límite de Líneas y Modularización

Directriz obligatoria para evitar archivos monolíticos difíciles de mantener, revisar o editar sin errores de contexto en el BackEnd.

## 📏 Límites de Tamaño por Archivo

1. **Límite Blando (`500` líneas):** Al superar las `500` líneas en cualquier archivo de lógica (`src/routes/`, `src/services/`, `src/repositories/`, `src/providers/`, `src/utils/`), se debe planificar su división por sub-responsabilidad antes de seguir agregando features.
2. **Límite Duro (`700` líneas):** **Prohibido** superar las `700` líneas en archivos de lógica de negocio, HTTP, repositorios o proveedores. Todo archivo que exceda `700` líneas debe refactorizarse en módulos cohesivos.
3. **Excepción Acotada (Catálogos de Datos Puros):** Los datasets estáticos en `src/db/history/*.ts` (`daily-facts.ts`, `all-stars.ts`, `all-nba.ts`, `player-bios.ts`, etc.) constituyen una excepción explícita al límite duro de `700` líneas siempre que contengan arreglos declarativos puros sin lógica de negocio ni queries.

## 🧱 Estrategia de División Recomendada

- **Providers (`src/providers/`):** Separar esquemas TypeBox (`espn-schemas.ts`), mappers puros (`espn-mappers.ts`) y cliente de endpoints por dominio (`espn-nba-provider.ts`).
- **Repositories (`src/repositories/`):** Dividir repositorios extensos por subdominio (ej. `history-awards-repository.ts`, `history-franchises-repository.ts`, `history-stories-repository.ts`) reexportados desde un barrel o facade si hace falta.
- **Services (`src/services/`):** Extraer cálculos puros a helpers o servicios dedicados (ej. `mvp-tracker-service.ts` separado de `stats-service.ts`).
- **Seeding (`src/db/seed-history.ts`):** Extraer cada bloque transaccional a runners modulares en `src/db/seeders/` invocables desde el entrypoint único `seed-history.ts`.

## ✅ Checklist de Verificación

- [ ] Ningún archivo nuevo o modificado de lógica supera las `700` líneas (objetivo `<= 500` líneas).
- [ ] Cada nuevo módulo en `src/services/` o `src/utils/` conserva su test 1:1 en `tests/`.
- [ ] `bun run typecheck`, `bun run lint` y `bun test` en verde tras cada extracción.
