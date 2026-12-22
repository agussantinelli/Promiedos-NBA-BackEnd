# 🗄️ Qué se guarda en la Base de Datos y Ejemplos de Código — Promiedos NBA

> **Documento:** `docs/code/06_DATABASE_AND_PERSISTENCE_GUIDE.md` · **Motor:** PostgreSQL + **Kysely (`CamelCasePlugin`)** · **Schema:** [`src/db/schema.ts`](../../src/db/schema.ts) · **Migraciones:** `001`–`008`

---

## 1. Visión Rápida: ¿Qué va a PostgreSQL y qué va solo a Caché?

| Dato | ¿Dónde vive? | ¿Por qué? |
|---|---|---|
| Ligas, temporadas y **30 franquicias** (`teams`) | **PostgreSQL** (`seed.ts`) | Catálogo base relacional (estadios, coordenadas, colores, `headCoach`, `isNbaCupWinner`). |
| **Partidos** (`games`: marcador, parciales, `broadcasters`) | **PostgreSQL** + caché TTL | Permite consultar fechas pasadas, historial del equipo y boxscores sin reconsultar ESPN. |
| **Jugadores** (`players`) y **traspasos** (`player_team_tenures`) | **PostgreSQL** + caché sync `6h` | Mantiene `external_id` único de ESPN e historial de etapas por equipo (`is_active`, `joined_at`, `left_at`). |
| **Boxscore individual** (`player_stats`) | **PostgreSQL** + caché sync | Guarda `MIN`, `PTS`, `REB`, `AST`, `ROB`, `TAP`, `PER`, `TC`, `3P`, `TL`, `+/-`, `started` por partido y jugador. |
| **Posiciones en vivo** (`standings`), **Líderes** (`leaders`) y **Noticias** (`news`) | **Caché en memoria (`MemoryCacheStore`)** (`5 min`) | Datos agregados que cambian rápido desde ESPN/RSS; si ESPN falla, `standings` cae al cálculo desde `games` en PostgreSQL. |

---

## 2. Detalle Tabla por Tabla (Migraciones `001`–`008`)

### 2.1 `leagues` y `seasons` (`002`)
- **`leagues`**: desacopla la competencia (`id`, `slug` único `'nba'`, `name`, `quarter_minutes = 12`).
- **`seasons`**: temporadas por liga (`id`, `league_id`, `name` `'2025-26'`, `season_type`, `is_active`).

### 2.2 `teams` (`001`, `002`, `003`)
Almacena las 30 franquicias NBA:
- Identidad: `id`, `league_id`, `name`, `abbreviation` (`UNIQUE`), `city`, `conference` (`'East' | 'West'`), `division`, `nickname`, `founded_year`, `championships`.
- Branding y estado actual: `logo_url`, `primary_color`, `secondary_color`, `head_coach`, `is_nba_cup_winner`.
- Estadio y mapa: `arena`, `arena_image_url`, `arena_capacity`, `arena_opened_year`, `arena_address`, `latitude`, `longitude`.

### 2.3 `players` y `player_team_tenures` (`001`, `003`, `007`)
- **`players`**: identidad biográfica (`id`, `external_id` único de ESPN, `first_name`, `last_name`, `team_id`, `position`, `jersey_number`, `birth_date`, `height`, `photo_url`).
- **`player_team_tenures`**: historial de pertenencia a cada franquicia (`player_id`, `team_id`, `jersey_number`, `position`, `is_active`, `joined_at`, `left_at`). Si un jugador es traspasado, su etapa anterior queda cerrada (`is_active = false`, `left_at = now()`) y se abre una nueva etapa activa en el nuevo equipo.

### 2.4 `games` (`001`, `004`, `005`, `006`)
Almacena cada partido NBA:
- `external_id` (`UNIQUE` de ESPN para upsert idempotente).
- `season_id`, `home_team_id`, `away_team_id`.
- `home_score`, `away_score`, `status` (`'scheduled' | 'live' | 'final'`), `period`, `clock`.
- `quarter_scores` (`jsonb`: `{ home: number[], away: number[] }`).
- `broadcasters` (`jsonb`: `Array<{ name, scope }>` filtrado para señales de Argentina).
- `scheduled_at` (`TIMESTAMPTZ` en UTC).

### 2.5 `player_stats` y `team_season_stats` (`001`, `008`)
- **`player_stats`**: estadísticas individuales por partido (`game_id`, `player_id` con índice único compuesto `(game_id, player_id)`, `team_id`, `started`, `minutes`, `points`, `rebounds`, `assists`, `steals`, `blocks`, `turnovers`, `fg_made`, `fg_attempted`, `fg3_made`, `fg3_attempted`, `ft_made`, `ft_attempted`, `plus_minus`).
- **`team_season_stats`**: tabla preparada para persistir agregados por equipo y temporada (`games_played`, `wins`, `losses`, `ppg`, `oppg`, `rpg`, `apg`, `spg`, `bpg`, `tpg`, `fg_pct`, `fg3_pct`, `ft_pct`).

---

## 3. Ejemplos Reales de Código (Kysely + PostgreSQL)

### 3.1 Conexión y `CamelCasePlugin` (`src/db/index.ts`)
Kysely traduce automáticamente columnas `snake_case` de PostgreSQL a propiedades `camelCase` en TypeScript:

```typescript
export function getDb(): Kysely<Database> {
  if (!db) {
    db = new Kysely<Database>({
      dialect: new PostgresJSDialect({ postgres: getPgClient() }),
      plugins: [new CamelCasePlugin()],
    });
  }
  return db;
}
```

### 3.2 Upsert Idempotente de Partidos (`src/services/live-sync-service.ts`)
Al sincronizar desde ESPN, `upsertGame` inserta el partido o actualiza marcador/estado sin pisar `quarterScores` ni `broadcasters` si el snapshot viene parcial:

```typescript
const updateFields: Record<string, unknown> = {
  homeScore: snapshot.homeScore,
  awayScore: snapshot.awayScore,
  status: snapshot.status,
  period: snapshot.period,
  clock: snapshot.clock,
  scheduledAt: snapshot.scheduledAt,
};
if (snapshot.quarterScores !== null) {
  updateFields.quarterScores = snapshot.quarterScores;
}
if (snapshot.broadcasters.length > 0) {
  updateFields.broadcasters = broadcastersJson;
}

await getDbFn()
  .insertInto('games')
  .values({ externalId: snapshot.externalId, seasonId, homeTeamId, awayTeamId, ... })
  .onConflict((oc) => oc.column('externalId').doUpdateSet(updateFields))
  .execute();
```

### 3.3 Sincronización de Roster y Traspasos en Transacción (`src/repositories/team-repository.ts`)
Cuando un jugador cambia de equipo, la transacción cierra su etapa anterior en `player_team_tenures` y registra la nueva:

```typescript
await trx
  .updateTable('playerTeamTenures')
  .set({ isActive: false, leftAt: now })
  .where('playerId', '=', playerId)
  .where('teamId', '!=', teamId)
  .where('isActive', '=', true)
  .execute();
```

### 3.4 Upsert de Boxscore por Jugador y Partido (`src/repositories/stats-repository.ts`)
Usa el índice único `(game_id, player_id)` creado en la migración `008` para actualizar estadísticas en vivo o finalizadas sin duplicar filas:

```typescript
await trx
  .insertInto('playerStats')
  .values({
    gameId,
    playerId,
    teamId,
    started: stat.started,
    minutes: stat.minutes,
    points: stat.points,
    rebounds: stat.rebounds,
    assists: stat.assists,
    steals: stat.steals,
    blocks: stat.blocks,
    turnovers: stat.turnovers,
    fgMade: stat.fgMade,
    fgAttempted: stat.fgAttempted,
    fg3Made: stat.fg3Made,
    fg3Attempted: stat.fg3Attempted,
    ftMade: stat.ftMade,
    ftAttempted: stat.ftAttempted,
    plusMinus: stat.plusMinus,
  })
  .onConflict((oc) => oc.columns(['gameId', 'playerId']).doUpdateSet({ ... }))
  .execute();
```

### 3.5 Consulta con Filtro por Rango Horario UTC (`src/repositories/game-repository.ts`)
Los partidos se consultan por rango UTC correspondiente al día de Argentina (`America/Argentina/Buenos_Aires`), aprovechando índices sobre `scheduled_at`:

```typescript
const rows = await resolveDb()
  .selectFrom('games as g')
  .innerJoin('teams as ht', 'ht.id', 'g.homeTeamId')
  .innerJoin('teams as at', 'at.id', 'g.awayTeamId')
  .select([...])
  .where('g.scheduledAt', '>=', range.startUtc)
  .where('g.scheduledAt', '<', range.endUtc)
  .orderBy('g.scheduledAt', 'asc')
  .execute();
```
