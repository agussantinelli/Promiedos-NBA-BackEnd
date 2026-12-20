# 🏀 Dominio NBA, Entidades y Persistencia

> **Documento:** `docs/code/02_DOMAIN_AND_PERSISTENCE.md` · **Fuente de verdad:** [`src/db/schema.ts`](../../src/db/schema.ts) y [`001_initial_schema.ts`](../../src/db/migrations/001_initial_schema.ts)

---

## 1. Modelo de Datos Actual (Fase 0 — Implementado)

Actualmente `src/db/schema.ts` y `src/db/migrations/001_initial_schema.ts` definen 4 tablas relacionales en PostgreSQL mediante Kysely (con `CamelCasePlugin` para mapear `snake_case` ↔ `camelCase`):

```mermaid
erDiagram
    TEAMS ||--o{ PLAYERS : "has"
    TEAMS ||--o{ GAMES : "home_team"
    TEAMS ||--o{ GAMES : "away_team"
    PLAYERS ||--o{ PLAYER_STATS : "records"
    GAMES ||--o{ PLAYER_STATS : "includes"

    TEAMS {
        serial id PK
        text name
        text abbreviation UK
        text city
        text conference
        text division
        timestamp created_at
    }
    PLAYERS {
        serial id PK
        text first_name
        text last_name
        int team_id FK
        text position
        int jersey_number
        timestamp created_at
    }
    GAMES {
        serial id PK
        int home_team_id FK
        int away_team_id FK
        int home_score
        int away_score
        text status
        timestamp scheduled_at
        timestamp created_at
    }
    PLAYER_STATS {
        serial id PK
        int player_id FK
        int game_id FK
        int points
        int rebounds
        int assists
        int steals
        int blocks
        real minutes
    }
```

### Detalle de Tablas Existentes

| Tabla SQL | Export TS | Propósito | Restricciones Clave |
|---|---|---|---|
| `teams` | `teams` | Franquicias NBA (`name`, `abbreviation`, `city`, `conference`, `division`). | `abbreviation` único (`UNIQUE`), `conference` en `'East' \| 'West'`. |
| `players` | `players` | Jugadores con posición, dorsal y vínculo opcional al equipo actual. | `team_id -> teams.id` (nullable para agentes libres/históricos). |
| `games` | `games` | Partidos entre equipo local y visitante con marcador, fecha y estado. | `home_team_id`, `away_team_id -> teams.id`; `status` default `'scheduled'`. |
| `player_stats` | `PlayerStatsTable` | Boxscore individual por partido (`points`, `rebounds`, `assists`, `steals`, `blocks`, `minutes`). | `player_id -> players.id`, `game_id -> games.id`. |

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
