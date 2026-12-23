# 🗄️ Qué se guarda en la Base de Datos y Ejemplos de Código — Promiedos NBA

> **Documento:** `docs/code/06_DATABASE_AND_PERSISTENCE_GUIDE.md` · **Motor:** PostgreSQL + **Kysely (`CamelCasePlugin`)** · **Schema:** [`src/db/schema.ts`](../../src/db/schema.ts) · **Migraciones:** `001`–`010`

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

### 2.6 Archivo Histórico y Perfiles de Franquicia (`009`, `010`, `db:seed-history`)
Cargado de forma idempotente desde `src/db/history/` (`players.ts`, `awards.ts`, `championships.ts`, `hall-of-fame.ts`, `records.ts`, `daily-facts.ts`, `team-profiles.ts`):
- **`players` (`is_active`, `era`)**: `341` jugadores entre activos elegibles y leyendas históricas NBA/ABA (`findRosterPlayers` filtra `is_active = true`).
- **`awards` (`009`)**: `635+` premios completos (`MVP` NBA `1956–2026` y ABA `1968–1976`, `FMVP` `1969–2026`, `DPOY` `1983–2026`, `ROY` `1953–2026`, `6MOY` `1983–2026`, `MIP` `1986–2026`, `ALL_STAR` / All-Star MVP `1951–2026`, `HOF` y `RING_NBA`/`RING_ABA` autoderivados).
- **`championships` y `championship_lineups` (`009`)**: `80` campeonatos NBA (`1947–2026`) y `9` ABA (`1968–1976`) con `franchise_id` de continuidad y quintetos titulares completos (`1990–2026`).
- **`team_hall_of_fame`, `historical_records`, `daily_facts` (`009`)**: `81` entradas HOF por franquicia, `36` récords históricos y `38` efemérides sin fechas duplicadas.
- **`team_history_profiles` (`010`)**: `30` perfiles en español con año de fundación, liga de origen, nombres anteriores, colores, rivales, lema, historia e idiosincrasia.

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

---

## 4. Recopilatorio de Datos Seedeados (`src/db/seed.ts`)

El script idempotente [`src/db/seed.ts`](../../src/db/seed.ts) (alimentado por [`src/db/teams-data.ts`](../../src/db/teams-data.ts) y [`src/db/team-details-data.ts`](../../src/db/team-details-data.ts)) inserta o actualiza dentro de una única transacción los siguientes registros base:

### 4.1 Liga y Temporada Activa (`leagues` y `seasons`)

| Tabla | Campos Seedeados |
|---|---|
| `leagues` | `slug: 'nba'`, `name: 'NBA'`, `quarter_minutes: 12` |
| `seasons` | `league_id` (FK a `'nba'`), `label: '2025-26'`, `is_active: true` |

### 4.2 Las 30 Franquicias NBA (`teams`)

Además de los campos mostrados en la tabla, cada franquicia recibe:
- `logo_url`: `https://cdn.nba.com/logos/nba/<nbaTeamId>/primary/L/logo.svg`
- `arena_image_url`: `/images/arenas/<abbr>.webp`
- `is_nba_cup_winner`: `true` únicamente para `BOS` (`false` en el resto)

| Abbr | Franquicia | Conf. / División | Fund. | Títulos | Apodo | Head Coach | Estadio (Año / Cap.) | Dirección | Coordenadas (`lat`, `lng`) | Colores (`prim` / `sec`) |
|---|---|---|---|---|---|---|---|---|---|---|
| `ATL` | Atlanta Hawks | East / Southeast | 1946 | 1 | Hawks | Quin Snyder | State Farm Arena (1999 · 16.888) | 1 State Farm Dr, Atlanta, GA 30303 | `33.7573`, `-84.3963` | `#E03A3E` / `#C1D32F` |
| `BOS` | Boston Celtics | East / Atlantic | 1946 | 18 | The C's | Joe Mazzulla | TD Garden (1995 · 19.156) | 100 Legends Way, Boston, MA 02114 | `42.3662`, `-71.0621` | `#007A33` / `#BA9653` |
| `BKN` | Brooklyn Nets | East / Atlantic | 1967 | 0 | Nets | Jordi Fernández | Barclays Center (2012 · 17.732) | 620 Atlantic Ave, Brooklyn, NY 11217 | `40.6826`, `-73.9754` | `#000000` / `#FFFFFF` |
| `CHA` | Charlotte Hornets | East / Southeast | 1988 | 0 | Buzz City | Charles Lee | Spectrum Center (2005 · 19.077) | 333 E Trade St, Charlotte, NC 28202 | `35.2251`, `-80.8392` | `#1D1160` / `#00788C` |
| `CHI` | Chicago Bulls | East / Central | 1966 | 6 | Bulls | Tiago Splitter | United Center (1994 · 20.917) | 1901 W Madison St, Chicago, IL 60612 | `41.8807`, `-87.6742` | `#CE1141` / `#000000` |
| `CLE` | Cleveland Cavaliers | East / Central | 1970 | 1 | Cavs | Kenny Atkinson | Rocket Mortgage FieldHouse (1994 · 19.432) | 1 Center Court, Cleveland, OH 44115 | `41.4965`, `-81.6882` | `#860038` / `#FDBB30` |
| `DAL` | Dallas Mavericks | West / Southwest | 1980 | 1 | Mavs | Dusty May | American Airlines Center (2001 · 19.200) | 2500 Victory Ave, Dallas, TX 75219 | `32.7905`, `-96.8103` | `#00538C` / `#B8C4CA` |
| `DEN` | Denver Nuggets | West / Northwest | 1967 | 1 | Mile High | David Adelman | Ball Arena (1999 · 19.520) | 1000 Chopper Cir, Denver, CO 80204 | `39.7487`, `-105.0077` | `#0E2240` / `#FEC524` |
| `DET` | Detroit Pistons | East / Central | 1941 | 3 | Motor City | J.B. Bickerstaff | Little Caesars Arena (2017 · 20.332) | 2645 Woodward Ave, Detroit, MI 48201 | `42.3410`, `-83.0553` | `#C8102E` / `#1D42BA` |
| `GSW` | Golden State Warriors | West / Pacific | 1946 | 7 | Dubs | Steve Kerr | Chase Center (2019 · 18.064) | 1 Warriors Way, San Francisco, CA 94158 | `37.7680`, `-122.3877` | `#1D428A` / `#FFC72C` |
| `HOU` | Houston Rockets | West / Southwest | 1967 | 2 | Clutch City | Ime Udoka | Toyota Center (2003 · 18.055) | 1510 Polk St, Houston, TX 77002 | `29.7508`, `-95.3621` | `#CE1141` / `#C4CED4` |
| `IND` | Indiana Pacers | East / Central | 1967 | 0 | Pacers | Rick Carlisle | Gainbridge Fieldhouse (1999 · 17.274) | 125 S Pennsylvania St, Indianapolis, IN 46204 | `39.7639`, `-86.1555` | `#002D62` / `#FDBB30` |
| `LAC` | Los Angeles Clippers | West / Pacific | 1970 | 0 | Clips | Tyronn Lue | Intuit Dome (2024 · 18.000) | 3900 W Century Blvd, Inglewood, CA 90303 | `33.9447`, `-118.3426` | `#C8102E` / `#1D428A` |
| `LAL` | Los Angeles Lakers | West / Pacific | 1947 | 17 | Purple & Gold | JJ Redick | Crypto.com Arena (1999 · 18.997) | 1111 S Figueroa St, Los Angeles, CA 90015 | `34.0430`, `-118.2673` | `#552583` / `#FDB927` |
| `MEM` | Memphis Grizzlies | West / Southwest | 1995 | 0 | Grit & Grind | Tuomas Iisalo | FedExForum (2004 · 17.794) | 191 Beale St, Memphis, TN 38103 | `35.1382`, `-90.0505` | `#5D76A9` / `#12173F` |
| `MIA` | Miami Heat | East / Southeast | 1988 | 3 | Heat | Erik Spoelstra | Kaseya Center (1999 · 19.600) | 601 Biscayne Blvd, Miami, FL 33132 | `25.7814`, `-80.1870` | `#98002E` / `#F9A01B` |
| `MIL` | Milwaukee Bucks | East / Central | 1968 | 2 | Bucks | Taylor Jenkins | Fiserv Forum (2018 · 17.341) | 1111 Vel R. Phillips Ave, Milwaukee, WI 53203 | `43.0451`, `-87.9174` | `#00471B` / `#EEE1C6` |
| `MIN` | Minnesota Timberwolves | West / Northwest | 1989 | 0 | Wolves | Chris Finch | Target Center (1990 · 18.798) | 600 N 1st Ave, Minneapolis, MN 55403 | `44.9795`, `-93.2760` | `#0C2340` / `#78BE20` |
| `NOP` | New Orleans Pelicans | West / Southwest | 2002 | 0 | Pels | Jamahl Mosley | Smoothie King Center (1999 · 16.867) | 1501 Dave Dixon Dr, New Orleans, LA 70113 | `29.9490`, `-90.0821` | `#0C2340` / `#C8102E` |
| `NYK` | New York Knicks | East / Atlantic | 1946 | 2 | Knickerbockers | Mike Brown | Madison Square Garden (1968 · 19.812) | 4 Pennsylvania Plaza, New York, NY 10001 | `40.7505`, `-73.9934` | `#006BB6` / `#F58426` |
| `OKC` | Oklahoma City Thunder | West / Northwest | 1967 | 1 | Thunder | Mark Daigneault | Paycom Center (2002 · 18.203) | 100 W Reno Ave, Oklahoma City, OK 73102 | `35.4634`, `-97.5151` | `#007AC1` / `#EF3B24` |
| `ORL` | Orlando Magic | East / Southeast | 1989 | 0 | Magic | Sean Sweeney | Kia Center (2010 · 18.846) | 400 W Church St, Orlando, FL 32801 | `28.5392`, `-81.3839` | `#0077C0` / `#C4CED4` |
| `PHI` | Philadelphia 76ers | East / Atlantic | 1946 | 3 | Sixers | Nick Nurse | Wells Fargo Center (1996 · 20.478) | 3601 S Broad St, Philadelphia, PA 19148 | `39.9012`, `-75.1720` | `#006BB6` / `#ED174C` |
| `PHX` | Phoenix Suns | West / Pacific | 1968 | 0 | Suns | Jordan Ott | Footprint Center (1992 · 17.071) | 201 E Jefferson St, Phoenix, AZ 85004 | `33.4457`, `-112.0712` | `#1D1160` / `#E56020` |
| `POR` | Portland Trail Blazers | West / Northwest | 1970 | 1 | Rip City | Micah Nori | Moda Center (1995 · 19.393) | 1 N Center Ct St, Portland, OR 97227 | `45.5316`, `-122.6668` | `#E03A3E` / `#000000` |
| `SAC` | Sacramento Kings | West / Pacific | 1923 | 1 | Kings | Mike Woodson | Golden 1 Center (2016 · 17.608) | 500 David J Stern Walk, Sacramento, CA 95814 | `38.5802`, `-121.4997` | `#5A2D81` / `#63727A` |
| `SAS` | San Antonio Spurs | West / Southwest | 1967 | 5 | Silver & Black | Mitch Johnson | Frost Bank Center (2002 · 18.418) | 1 AT&T Center Pkwy, San Antonio, TX 78219 | `29.4270`, `-98.4375` | `#000000` / `#C4CED4` |
| `TOR` | Toronto Raptors | East / Atlantic | 1995 | 1 | Raps | Darko Rajaković | Scotiabank Arena (1999 · 19.800) | 40 Bay St, Toronto, ON M5J 2X2 | `43.6435`, `-79.3791` | `#CE1141` / `#000000` |
| `UTA` | Utah Jazz | West / Northwest | 1974 | 0 | Jazz | Will Hardy | Delta Center (1991 · 18.206) | 301 S Temple, Salt Lake City, UT 84101 | `40.7683`, `-111.9011` | `#002B5C` / `#F9A01B` |
| `WAS` | Washington Wizards | East / Southeast | 1961 | 1 | Wizards | Adam Caporn | Capital One Arena (1997 · 20.356) | 601 F St NW, Washington, DC 20004 | `38.8981`, `-77.0209` | `#002B5C` / `#E31837` |
