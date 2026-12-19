---
name: test
description: Estándares y buenas prácticas para tests unitarios con Vitest en Promiedos-NBA BackEnd.
---

# 🧪 Promiedos-NBA BackEnd — Unit Testing

Directrices para escribir tests unitarios rápidos, deterministas y mantenibles (a aplicar desde la instalación de Vitest en Fase 1).

## 📏 Reglas Obligatorias

1. **Framework Oficial:** Usar **Vitest** con soporte nativo ESM y TypeScript.
2. **Patrón AAA:** Estructurar cada test con bloques claros *Arrange → Act → Assert* sin comentarios innecesarios.
3. **Aislamiento Total:** Los tests unitarios de `src/services/` y `src/utils/` no deben depender de red ni de una base de datos PostgreSQL activa; inyectar o mockear la dependencia de `db` / proveedor externo.
4. **Determinismo:** Congelar fechas/tiempos con `vi.useFakeTimers()` cuando se testeen jornadas NBA (`today`, `by-date`) y restaurar mocks en `afterEach`.
5. **Cobertura de Casos Borde:** Incluir siempre camino feliz, entidad no encontrada (`null` / `404`), entradas vacías y casos límite matemáticos (ej.: `gamesPlayed = 0` en promedios).
6. **Conteos Reales:** Al agregar o quitar suites, actualizar los conteos reales en `README.md`, `docs/guides/02_TESTING.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`.

## ✅ Checklist de Verificación

- [ ] Cada archivo de test corre en milisegundos sin DB externa.
- [ ] Sin estado compartido mutable entre casos `it(...)`.
- [ ] Mocks restaurados tras cada test.
