---
name: history-seeding
description: Reglas obligatorias para modularizar, nombrar y ejecutar el seeding histórico NBA/ABA (src/db/history/ y db:seed-history) de forma idempotente en Promiedos-NBA BackEnd.
---

# 🏛️ Promiedos-NBA BackEnd — History Seeding & Modular Data

Directrices para mantener organizado, tipado e idempotente el archivo histórico de la NBA y la ABA en `src/db/history/` y `src/db/seed-history.ts`.

## 📏 Reglas Obligatorias

1. **Unificación de Entrypoint (`src/db/seed-history.ts`):** Todo el cargado histórico se ejecuta mediante `bun run db:seed-history`. **Prohibido** crear scripts separados por fase (ej. `seed-phase12.ts`) o usar nombres genéricos como `extras`.
2. **Modularización por Categoría (`src/db/history/`):**
   - Tipos compartidos en `src/db/history/types.ts` y re-exportación única desde `src/db/history/index.ts`.
   - Separar datasets por dominio: `players.ts`, `player-bios.ts`, `player-bios-extra.ts`, `all-stars.ts`, `all-nba.ts`, `all-defensive.ts`, `awards.ts`, `championships.ts`, `championship-rotations.ts`, `championship-rosters.ts`, `hall-of-fame.ts`, `records.ts`, `daily-facts.ts`, `team-profiles.ts`, `stories.ts`, `relocations-and-logos.ts`, `retired-jerseys-and-rivalries.ts`, `franchise-legends.ts`, `iconic-squads.ts` y `player-photos.ts`.
   - Sincronizar fotos carnet de jugadores activos e históricos con `bun run db:sync-photos` (`src/db/sync-player-photos.ts`).
3. **Resolución Segura de Claves Foráneas:**
   - Resolver `teamAbbr` contra `teams` (`teamIdByAbbr`) y `playerKey` / nombre normalizado sin acentos contra `players` (`playerIdByKey`, `playerIdByName`) dentro de una única transacción `db.transaction()`.
   - Si un jugador histórico no está en `players` para relaciones opcionales (ej. `retired_jerseys.player_id` o `sixth_man_player_id`), guardar `null` sin romper la FK.
4. **Idempotencia Estricta:**
   - Toda inserción debe usar `.onConflict(...).doUpdateSet(...)` sobre claves únicas naturales (`slug`, `(team_id, order_index)`, `(team_id, start_year)`, `(team_id, jersey_number, honoree_name)`, etc.) o verificación previa en la misma transacción.
   - Ejecutar `bun run db:seed-history` dos veces seguidas debe finalizar sin errores ni duplicados.
5. **Cero Comentarios y Datos Fieles:** Respetar `code-quality` (sin comentarios en archivos `.ts`), usar `franchiseAbbr: null` para franquicias extintas (ej. *Baltimore Bullets 1948*) y mantener continuidad oficial NBA/ABA (`GSW` para Philadelphia Warriors, `OKC` para Seattle SuperSonics).

## ✅ Checklist de Verificación

- [ ] Nuevos tipos agregados en `src/db/history/types.ts` y exportados en `src/db/history/index.ts`.
- [ ] `bun run db:seed-history` ejecutado dos veces consecutivas con éxito.
- [ ] `bun run typecheck`, `bun run lint` y `bun test` en verde.
