---
name: test
description: Estándares y buenas prácticas para tests unitarios con bun test en Promiedos-NBA BackEnd.
---

# 🧪 Promiedos-NBA BackEnd — Unit Testing

Directrices para escribir tests unitarios rápidos, deterministas y mantenibles usando **`bun test`**.

## 📏 Reglas Obligatorias

1. **Framework Oficial:** Usar **`bun test`** (`import { describe, it, expect, mock, beforeEach, afterEach } from 'bun:test'`).
2. **Patrón AAA:** Estructurar cada test con bloques claros *Arrange → Act → Assert* sin comentarios innecesarios.
3. **Aislamiento Total:** Los tests unitarios de `src/services/` y `src/utils/` no deben depender de red ni de PostgreSQL activo; inyectar o mockear la dependencia de `db` / proveedor externo.
4. **Determinismo:** Usar `setSystemTime(...)` de `bun:test` cuando se testeen jornadas NBA (`today`, `by-date`) y restaurar en `afterEach`.
5. **Cobertura de Casos Borde:** Incluir siempre camino feliz, entidad no encontrada (`null` / `404`), entradas vacías y casos límite matemáticos (ej.: `gamesPlayed = 0` en promedios).
6. **Conteos Reales:** Al agregar o quitar suites, actualizar los conteos reales en `README.md`, `docs/guides/02_TESTING.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`.
