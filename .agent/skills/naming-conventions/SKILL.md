---
name: naming-conventions
description: Convenciones de nombres para archivos, funciones y columnas de base de datos en Promiedos-NBA BackEnd.
---

# 🏷️ Promiedos-NBA BackEnd — Naming Conventions

Estándares de naming para un codebase consistente y profesional.

## 📂 Archivos

| Tipo | Convención | Ejemplo |
|------|-----------|---------|
| Routes / Handlers | `kebab-case` | `game-routes.ts` |
| Services | `kebab-case` | `game-service.ts` |
| Repositories | `kebab-case` | `game-repository.ts` |
| Tipos / DTOs | `kebab-case.ts` | `src/types/game.ts` |
| DB Schema | `schema.ts` (único archivo) | `src/db/schema.ts` |
| Migraciones | `NNN_kebab_or_snake.ts` | `001_initial_schema.ts` |
| Directorios | `kebab-case` | `src/routes/player-stats/` |

## 🔡 Código TypeScript

1. **Funciones y variables**: `camelCase` — `getGameById`, `homeScore`.
2. **Tipos e Interfaces**: `PascalCase` — `GameRow`, `PlayerStatsResult`.
3. **Constantes**: `UPPER_SNAKE_CASE` — `DEFAULT_PORT`, `MAX_RETRIES`.

## 🗄️ Base de Datos (Kysely + PostgreSQL)

- **Tablas y columnas:** `snake_case` en PostgreSQL (`src/db/migrations/`).
- **Interfaces y propiedades TS:** `PascalCase` para interfaces (`TeamsTable`, `PlayerStatsTable`) y `camelCase` para columnas (`firstName`, `playerId`) gracias a `CamelCasePlugin`.

```typescript
export interface PlayerStatsTable {
  id: Generated<number>;
  playerId: number;
  gamesPlayed: number;
}
```
