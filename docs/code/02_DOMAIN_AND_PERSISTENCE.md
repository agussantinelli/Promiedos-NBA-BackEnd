# 🏀 Dominio NBA, Entidades y Persistencia

> **Documento:** `docs/code/02_DOMAIN_AND_PERSISTENCE.md` · **Fuente de verdad:** [`src/db/schema.ts`](../../src/db/schema.ts) y [`001_initial_schema.ts`](../../src/db/migrations/001_initial_schema.ts)

---

## 1. Modelo de Datos Implementado (Migraciones `001`–`011`)

`src/db/schema.ts` y `src/db/migrations/001`..`011` definen el esquema relacional en PostgreSQL mediante Kysely (con `CamelCasePlugin` para mapear automáticamente `snake_case` ↔ `camelCase`):

```mermaid
erDiagram
    LEAGUES ||--o{ SEASONS : "organizes"
    LEAGUES ||--o{ TEAMS : "includes"
    SEASONS ||--o{ GAMES : "contains"
    TEAMS ||--o{ PLAYERS : "current_team"
    TEAMS ||--o{ PLAYER_TEAM_TENURES : "tenures"
    PLAYERS ||--o{ PLAYER_TEAM_TENURES : "history"
    TEAMS ||--o{ GAMES : "home_team"
    TEAMS ||--o{ GAMES : "away_team"
    PLAYERS ||--o{ PLAYER_STATS : "records"
    GAMES ||--o{ PLAYER_STATS : "includes"
```

### Tablas Activas e Índices

| Tabla SQL | Migración | Propósito | Campos y Restricciones Clave |
|---|---|---|---|
| `leagues` | `002` | Soporte multi-liga (`nba`, futuro FIBA/EuroLeague). | `slug` único (`UNIQUE`), `name`, `quarter_minutes`. |
| `seasons` | `002` | Temporadas por liga (`2025-26`, `2026-27`). | `league_id -> leagues.id`, `is_active`, `season_type`. |
| `teams` | `001`–`003` | Las 30 franquicias NBA con ficha técnica y arena. | `abbreviation` único, `conference`, `division`, `head_coach`, `arena_capacity`, `latitude`, `longitude`, `is_nba_cup_winner`. |
| `players` | `001`, `003`, `007`, `009` | Jugadores activos (ESPN) y leyendas históricas NBA/ABA. | `external_id` único parcial, `team_id -> teams.id`, `birth_date`, `height`, `photo_url`, `is_active`, `era` (`'NBA' \| 'ABA' \| 'BOTH'`). |
| `player_team_tenures` | `007` | Historial de etapas por equipo (traspasos/trades). | `player_id`, `team_id`, `jersey_number`, `position`, `is_active`, `joined_at`, `left_at`. |
| `games` | `001`, `004`–`006` | Partidos con marcador, parciales y señales TV. | `external_id` único, `scheduled_at` (`TIMESTAMPTZ`), `quarter_scores` (`jsonb`), `broadcasters` (`jsonb`). |
| `player_stats` | `001`, `008` | Boxscore individual completo por partido. | `player_id`, `game_id`, `team_id`, `points`, `rebounds`, `assists`, `steals`, `blocks`, `turnovers`, `fg_*`, `fg3_*`, `ft_*`, `plus_minus`, `started`, `minutes`. |
| `team_season_stats` | `008` | Agregados por franquicia y temporada. | `(team_id, season_id)` único, `ppg`, `oppg`, `rpg`, `apg`, `spg`, `bpg`, `tpg`, `fg_pct`, `fg3_pct`, `ft_pct`. |
| `awards` | `009` | Premios individuales y anillos (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `ALL_NBA_*`, `ALL_DEF_*`, `ALL_STAR`, `ALL_ROOKIE_*`, `RING_NBA`, `RING_ABA`, `HOF`). | `player_id`, `team_id`, `season_id` nullable, `award_type`, `award_year`, `induction_year`; índices `(award_type, season_id)`, `(player_id, award_type)`, `(team_id)`. |
| `historical_records` | `009` | Récords históricos e hitos de temporada o juego. | `player_id`, `team_id`, `category`, `title`, `description`, `record_value`, `record_year`. |
| `championships` | `009`, `011` | Títulos NBA (`1947–2026`) y ABA (`1968–1976`). | `(league, year)` único, `franchise_id`, `team_name_at_time`, `runner_up_franchise_id`, `series_score`, `coach_name`, `finals_mvp_player_id`, `sixth_man_name`, `sixth_man_player_id`, `sixth_man_notes`, `finals_mvp_stats`. |
| `championship_lineups` | `009` | Quintetos titulares campeones (`1990–2026` + icónicos pre-1990/ABA). | `(championship_id, player_id)` único, `position` (`PG..C`), `is_finals_mvp`. |
| `team_hall_of_fame` | `009` | Miembros del Hall of Fame por franquicia. | `(team_id, player_id)` único, `induction_year`, `role_summary`; índice `(team_id, induction_year)`. |
| `daily_facts` | `009` | Efemérides NBA/ABA en español para *Dato del día*. | `month`, `day`, `year`, `league`, `title`, `description`; índice `(month, day)`. |
| `team_history_profiles` | `010` | Perfiles históricos e idiosincrasia de las 30 franquicias. | `team_id` único, `founded_year`, `origin_league`, `previous_names` (`jsonb`), colores, `rivals` (`jsonb`), `motto`, `history_summary`, `idiosyncrasy`. |
| `historical_stories` | `011` | Crónicas, mejores historias y curiosidades NBA/ABA en español. | `slug` único, `category`, `era`, `league`, `year`, `summary`, `body_markdown`, `related_team_ids` (`jsonb`), `featured`. |
| `franchise_relocations` | `011` | Historial cronológico de mudanzas y nombres de las 30 franquicias. | `(team_id, order_index)` único, `start_year`, `end_year`, `city`, `team_name`, `league_at_time`, `arena_name`. |
| `franchise_logos` | `011` | Escudos históricos por era vinculados a cada franquicia. | `(team_id, start_year)` único, `end_year`, `era_label`, `logo_url`, `description`. |
| `retired_jerseys` | `011` | Dorsales retirados por franquicia (jugadores, coaches y `#6` liga). | `(team_id, jersey_number, honoree_name)` único, `player_id` nullable, `retired_year`, `role`. |
| `franchise_rivalries` | `011` | Clásicos y rivalidades históricas de Playoffs entre franquicias. | `slug` único, `first_team_id`, `second_team_id`, `era_peak`, `playoff_series_count`, `signature_moment`. |

### Ejemplo Real — Upsert de Traspasos en `player_team_tenures` (`src/repositories/team-repository.ts`)
Cuando `EspnNbaDataProvider.fetchTeamRoster` sincroniza un plantel, si un jugador aparece en un nuevo equipo, `syncRoster` cierra su etapa anterior (`isActive: false`, `leftAt: now`) y abre una nueva sin perder su historial:
```typescript
await trx
  .updateTable('playerTeamTenures')
  .set({ isActive: false, leftAt: now })
  .where('playerId', '=', playerId)
  .where('teamId', '!=', teamId)
  .where('isActive', '=', true)
  .execute();
```

---

## 2. Evolución del Dominio Planificada (Fases 1, 2 y 5)

| Entidad Planificada | Fase | Propósito Funcional |
|---|---|---|
| `leagues` | Fase 1 / 5 | Desacopla el dominio para escalar de NBA a JJOO, EuroLeague, ACB, LNB y G League. |
| `seasons` | Fase 1 | Temporadas por liga (ej.: `2025-26`, `regular`, `playoffs`). |
| `teams` (extensión) | Fase 1 / 5 | `founded_year`, `arena`, `arena_image_url`, `primary_color`, `secondary_color`, `logo_url`, `championships`, `history_summary`. |
| `players` (extensión) | Fase 1 | `photo_url` (headshot del jugador). |
| `games` (extensión) | Fase 1 / 3 | `season_id`, `period`, `clock`, `quarter_scores` (JSONB), `external_id` único para upsert idempotente. |
| `player_stats` (extensión) | Fase 2 | `turnovers`, `fg_made`, `fg_attempted`, `fg3_made`, `fg3_attempted`, `ft_made`, `ft_attempted`, `plus_minus`, `started`. |
| `team_season_stats` | Fase 2 | Clasificaciones, victorias/derrotas, racha (`streak`), puntos a favor/en contra y diferencial por temporada. |
| `awards` | Fase 5 | Logros individuales (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `All-Star`, `Hall of Fame`). |
| `championships` & `championship_lineups` | Fase 5 | Historial completo de títulos **NBA y ABA** (`'NBA' \| 'ABA'`, serie, rival, coach) y quintetos titulares de esos equipos campeones. |
| `team_hall_of_fame` | Fase 5 | Miembros del Naismith Basketball Hall of Fame vinculados a cada franquicia (año de inducción y etapa). |
| `daily_facts` | Fase 5 | Curiosidades, récords y efemérides NBA/ABA en español para el **Dato del día** (selección determinista por fecha). |
| `historical_records` | Fase 5 | Récords históricos (máximos de puntos, triples, asistencias, rachas). |

---

## 3. Desglose Funcional por Módulo de Negocio

1. **Módulo `games` (`src/services/game-service.ts` — Fase 1):**
   - Consulta partidos del día (`today`), por fecha específica (`by-date`), en vivo (`live`) y detalle completo con boxscore.
   - Aplica la convención de jornada NBA (corte horario `America/New_York` para evitar que partidos nocturnos queden divididos por medianoche UTC).
2. **Módulo `teams` (`src/services/team-service.ts` — Fase 2 / 5):**
   - Listado de franquicias filtrable por conferencia/división, ficha histórica/cultural, títulos NBA/ABA, miembros del Hall of Fame de la franquicia y estadísticas agregadas de temporada.
3. **Módulo `players` (`src/services/player-service.ts` — Fase 1):**
   - Búsqueda y filtrado de jugadores, ficha biográfica y promedios por temporada.
4. **Módulo `stats` (`src/services/stats-service.ts` — Fase 2):**
   - Cálculo determinista de métricas:
     - `PPG = totalPoints / gamesPlayed`
     - `APG = totalAssists / gamesPlayed`
     - `RPG = totalRebounds / gamesPlayed`
     - `BPG = totalBlocks / gamesPlayed`
     - `SPG = totalSteals / gamesPlayed`
     - `Stocks = steals + blocks` (y promedio `SPG + BPG`)
   - Protección obligatoria contra división por cero (`gamesPlayed === 0 => 0`).
5. **Módulo `history` (`src/services/history-service.ts` — Fase 5):**
   - Consultas de campeones **NBA y ABA** con sus quintetos titulares históricos, finales, MVPs, ingresos al Hall of Fame (general y por franquicia), selecciones All-Star y el **Dato del día** (`fact-of-the-day`).

---

## 4. Estrategia de Caché (Planificada — Fase 3)

Dado que Promiedos NBA es una aplicación de lectura intensiva (*read-heavy*), la capa de servicios incorporará caché por TTL según volatilidad del dato:

| Categoría de Dato | Volatilidad | TTL Objetivo | Invalidación |
|---|---|---|---|
| Partidos en vivo (`/api/games/live`, `/today`) | Alta | `15s – 30s` | Por TTL o al finalizar ciclo de sync |
| Standings y líderes (`/api/stats/leaders`) | Media | `5m – 15m` | Al cerrar un partido (`status = 'final'`) |
| Fichas de equipos y jugadores | Baja | `1h – 6h` | Al actualizar roster o metadata |
| Historia, premios y campeones | Muy baja | `24h` | Manual / post-temporada |

Ver arquitectura de ingesta y caché en [`docs/tech/05_DATA_INGESTION_AND_CACHE.md`](../tech/05_DATA_INGESTION_AND_CACHE.md).
