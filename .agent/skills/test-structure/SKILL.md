---
name: test-structure
description: Regla obligatoria que exige agrupar todos los tests unitarios dentro de una subcarpeta tests/ en cada directorio que contenga archivos testeados en Promiedos-NBA BackEnd.
---

# 📁 Promiedos-NBA BackEnd — Test Structure (`tests/` por Directorio)

Convención obligatoria de organización de archivos de test para mantener limpio el árbol de código productivo.

## 📏 Reglas Obligatorias

1. **Subcarpeta `tests/` por Directorio Testeado:** Todo directorio bajo `src/` que tenga tests unitarios (`*.spec.ts`) **DEBE** alojarlos dentro de una subcarpeta `tests/` propia, nunca sueltos junto a los archivos de producción.
   - `src/utils/env.ts` → `src/utils/tests/env.spec.ts`
   - `src/services/team-service.ts` → `src/services/tests/team-service.spec.ts`
   - `src/integrations/nba-client.ts` → `src/integrations/tests/nba-client.spec.ts`
2. **Imports Relativos:** Desde `<dir>/tests/<nombre>.spec.ts`, importar el módulo bajo prueba con `../<nombre>` (y dependencias hermanas con `../../...`).
3. **Integración en Raíz:** Los tests de integración HTTP (`app.handle(new Request(...))`) viven en `tests/integration/<dominio>.integration.spec.ts`.
4. **Prohibido Sueltos en `src/`:** No dejar archivos `*.spec.ts` ni `*.test.ts` directamente en `src/utils/` o `src/services/` fuera de su carpeta `tests/`.

## ✅ Checklist de Verificación

- [ ] Ningún `*.spec.ts` fuera de una carpeta `tests/`.
- [ ] `bun test` descubre y ejecuta todas las suites sin configuración adicional.
