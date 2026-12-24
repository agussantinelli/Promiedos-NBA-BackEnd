# 📚 Organización de Datos Históricos (NBA y ABA)

> **Documento:** `docs/code/07_HISTORICAL_DATA_ORGANIZATION.md` · **Migraciones:** `009`–`014` · **Seed:** [`src/db/seed-history.ts`](../../src/db/seed-history.ts) (`bun run db:seed-history`)

---

## 1. Estructura Modular en `src/db/history/`

Para evitar archivos monolíticos difíciles de mantener, el catálogo histórico está subdividido por categoría dentro de `src/db/history/` y reexportado desde un único barrel [`index.ts`](../../src/db/history/index.ts):

| Archivo | Exportación | Volumen | Contenido Principal |
|---|---|---|---|
| `types.ts` | Interfaces `*Seed` | — | Contratos TypeScript (`HistoryPlayerSeed`, `HistoryAwardSeed`, `ChampionshipSeed`, `ChampionshipRotationSeed`, `TeamHofSeed`, `HistoricalRecordSeed`, `DailyFactSeed`, `TeamHistoryProfileSeed`, `HistoricalStorySeed`, `FranchiseRelocationSeed`, `FranchiseLogoEraSeed`, `RetiredJerseySeed`, `FranchiseRivalrySeed`). |
| `players.ts` | `HISTORY_PLAYERS` | `469` | Jugadores activos elegibles (2026-27) + recién retirados + leyendas NBA/ABA (1947–2026). |
| `all-stars.ts` | `ALL_STAR_AWARDS` | `1259` | Selecciones All-Star NBA (`1951–2026`) y ABA (`1968–1976`) expandidas por franquicia y año, con anotación de All-Star Game MVP. |
| `all-nba.ts` | `ALL_NBA_AWARDS` | `892` | Selecciones `ALL_NBA_1`, `ALL_NBA_2`, `ALL_NBA_3` y All-ABA (`1.º` y `2.º` Equipo) por franquicia y año (`1949–2026`). |
| `all-defensive.ts` | `ALL_DEFENSIVE_AWARDS` | `484` | Selecciones `ALL_DEF_1`, `ALL_DEF_2` y ABA All-Defensive por franquicia y año (`1969–2026`). |
| `awards.ts` | `HISTORY_AWARDS` | `3073` | `MVP` NBA (`1956–2026`) y ABA (`1968–1976`), `FMVP` (`1969–2026`), `DPOY` (`1983–2026`), `ROY` (`1953–2026`), `6MOY` (`1983–2026`), `MIP` (`1986–2026`), `HOF`, anillos autoderivados y la integración de `ALL_STAR_AWARDS` + `ALL_NBA_AWARDS` + `ALL_DEFENSIVE_AWARDS`. |
| `championships.ts` | `HISTORY_CHAMPIONSHIPS` | `89` | `80` ediciones NBA (`1947–2026`) y `9` ediciones ABA (`1968–1976`), con **100% de quintetos titulares completos (`PG`–`C`)**. |
| `championship-rotations.ts` | `CHAMPIONSHIP_ROTATIONS` | `43` | Sexto hombre, notas de rotación, stats de Finals MVP (`1990–2026`) y quintetos icónicos pre-1990/ABA. |
| `championship-rosters.ts` | `ALL_CHAMPIONSHIP_ROSTERS` | `89` | Planteles completos (`starters` + `bench`) de los `80` campeones NBA (`1947–2026`) y `9` ABA (`1968–1976`), fuente única de verdad para `RING_NBA`/`RING_ABA` y `championships.roster`. |
| `hall-of-fame.ts` | `TEAM_HOF_ENTRIES` | `81` | Miembros del Hall of Fame vinculados a cada franquicia (`team_id`, `induction_year`, `role_summary`). |
| `records.ts` | `HISTORICAL_RECORDS` | `36` | Récords históricos individuales y de franquicia (`100` pts de Wilt, `81` pts de Kobe, `30` AST de Skiles, `17` BLK de Elmore Smith, etc.). |
| `daily-facts.ts` | `DAILY_FACTS` | `38` | Efemérides NBA/ABA en español cubriendo los 12 meses del año sin fechas duplicadas. |
| `team-profiles.ts` | `TEAM_HISTORY_PROFILES` | `30` | Historia, año de fundación, liga de origen (`BAA`/`NBL`/`NBA`/`ABA`), nombres previos, colores, rivales, lema e idiosincrasia de las 30 franquicias. |
| `stories.ts` | `HISTORICAL_STORIES` | `22` | Crónicas y datos curiosos NBA/ABA en español (fusión `1976`, Silna, Bird vs. Magic, MVP `1962`, Atenas `2004`, Dream Team, etc.). |
| `relocations-and-logos.ts` | `FRANCHISE_RELOCATIONS`, `FRANCHISE_HISTORICAL_LOGOS` | `59` / `37` | Línea de tiempo de mudanzas de las 30 franquicias y etapas de escudos históricos por era (con PNGs locales en `static/images/logos/history/`). |
| `retired-jerseys-and-rivalries.ts` | `RETIRED_JERSEYS`, `FRANCHISE_RIVALRIES` | `74` / `8` | Dorsales retirados por club (`#6` liga incluida) y rivalidades históricas de Playoffs. |
| `franchise-legends.ts` | `FRANCHISE_LEGENDS`, `LEGENDS_EXTRA_PLAYERS` | `90` / `6` | Top 3 histórico de las 30 franquicias (`rank 1–3`) con etapa, promedios, logros y reseña en español. |
| `iconic-squads.ts` | `ICONIC_SQUADS` | `25` | Equipos históricos icónicos NBA/ABA por era con récord, coach, resultado en Playoffs, quinteto titular, sexto hombre y legado. |
| `player-bios.ts` | `PLAYER_BIOS` | `312` | Biografías base (nacimiento, nacionalidad, peso, envergadura, Draft, universidad, experiencia y mano hábil) para activos 2026-27, camadas Draft 2024–2026 y leyendas NBA/ABA. |
| `player-bios-extra.ts` | `EXTRA_PLAYER_BIOS` | `320` | Biografías complementarias (`632` totales): históricos faltantes del seed, rotación activa 2026-27 y referentes argentinos / internacionales. |
| `player-photos.ts` | `HISTORICAL_PLAYER_PHOTOS` | `93` | Mapeo curado (`nbaId` + `bbrefId`) de leyendas NBA/ABA usado por [`sync-player-photos.ts`](../../src/db/sync-player-photos.ts) (`bun run db:sync-photos`) para poblar `players.photo_url` junto con ESPN y `nba_api`. |
| `index.ts` | Barrel export | — | Punto único de importación usado por `seed-history.ts`. |

---

## 2. Decisiones de Modelado Relacional

### 2.1 Identidad Unificada de Jugadores (`players.is_active` y `players.era`)
- Todos los premios (`awards`), quintetos (`championship_lineups`), récords (`historical_records`) y miembros del Salón de la Fama (`team_hall_of_fame`) usan FK real a `players.id` (sin strings sueltos).
- La columna `players.is_active` (`boolean`) distingue jugadores del plantel actual (`true`) de leyendas retiradas (`false`), mientras `players.era` indica `'NBA' | 'ABA' | 'BOTH'`.
- `findRosterPlayers` en [`team-repository.ts`](../../src/repositories/team-repository.ts) filtra `is_active = true` para que las leyendas históricas nunca aparezcan en los planteles vigentes de `/teams/[id]`.

### 2.2 Catálogo Cerrado de Premios (`awards`)
- `award_type` acepta únicamente: `'MVP'`, `'FMVP'`, `'DPOY'`, `'ROY'`, `'6MOY'`, `'MIP'`, `'ALL_NBA_1'`, `'ALL_NBA_2'`, `'ALL_NBA_3'`, `'ALL_DEF_1'`, `'ALL_DEF_2'`, `'ALL_STAR'`, `'ALL_ROOKIE_1'`, `'ALL_ROOKIE_2'`, `'RING_NBA'`, `'RING_ABA'` y `'HOF'`.
- Cada premio guarda `team_id` además de `player_id` (para reconstruir qué premios ganó un jugador con cada franquicia, ej. LeBron James en `CLE`, `MIA` y `LAL`).
- `season_id` es nullable para soportar `HOF` (que utiliza `induction_year`, ej. 2025/2026) y temporadas históricas previas a la ingesta en vivo.
- El repositorio deriva `league: 'NBA' | 'ABA'` para distinguir MVPs coexistentes (1972, 1974, 1975, 1976).

### 2.3 Continuidad de Franquicias en `championships` y `/palmares`
- `franchise_id` apunta a la franquicia vigente en `teams` (ej. *Minneapolis Lakers* → `LAL`, *Syracuse Nationals* → `PHI`, *Seattle SuperSonics 1979* → `OKC`), mientras `team_name_at_time` conserva el nombre histórico exacto de esa final.
- Las franquicias extintas (*Baltimore Bullets 1948*, *Washington Capitols*, *Chicago Stags*, *Kentucky Colonels*, *Utah Stars*, *Oakland Oaks*, *Pittsburgh Pipers*) llevan `franchise_id: null` para no inflar el palmarés de clubes actuales.
- Los títulos ABA de `IND` (`3`) y `BKN` (`2`) se mantienen separados por `league = 'ABA'` y se filtran con `?league=all|nba|aba`.

### 2.4 Efemérides y Fallback Determinístico (`daily_facts`)
- `findDailyFact(month, day, dayOfYear)` busca primero coincidencia exacta `(month, day)` ordenada por `year DESC`.
- Si una fecha no tiene efeméride exacta, aplica fallback determinístico `allFacts[dayOfYear % allFacts.length]` para que `/api/history/fact-of-the-day` siempre devuelva contenido.

---

## 3. Cómo Funciona `seed-history.ts` (Idempotencia)

Ejecutar `bun run db:seed-history` corre todo dentro de una única transacción Kysely (`db.transaction().execute(async (trx) => ...)`):

1. **Resolución de `players` sin pisar datos vivos:** normaliza `firstName + lastName` sin tildes ni mayúsculas (`normalizeName`). Si el jugador ya existe por sync de ESPN, reutiliza su `id`; solo inserta si no existe (o marca `is_active = false` en retirados). Además, actualiza de forma idempotente las 11 columnas biográficas de `013_player_bio.ts` desde `PLAYER_BIOS` + `EXTRA_PLAYER_BIOS` (`632` jugadores).
2. **Autoderivación de anillos:** al insertar cada campeonato de `championships` (`onConflict(['league', 'year'])`) y su quinteto en `championship_lineups` (`onConflict(['championshipId', 'playerId'])`), genera automáticamente la fila `RING_NBA` o `RING_ABA` en `awards` para cada titular.
3. **Upsert de HOF, Perfiles y Catálogo `011`:** `team_hall_of_fame` hace `onConflict(['teamId', 'playerId'])`, `team_history_profiles` hace `onConflict('teamId')` serializando `previous_names` y `rivals` como `jsonb`, y `historical_stories`, `franchise_relocations`, `franchise_logos`, `retired_jerseys` y `franchise_rivalries` aplican upsert sobre sus claves únicas naturales, además de enriquecer `championships` con `CHAMPIONSHIP_ROTATIONS`.
4. **Deduplicación en memoria y reemplazo limpio:** `seed-history.ts` limpia y re-siembra `ALL_STAR`, `ALL_NBA_1`, `ALL_NBA_2`, `ALL_NBA_3`, `ALL_DEF_1` y `ALL_DEF_2` en cada corrida, mientras `awards`, `historical_records` y `daily_facts` verifican claves compuestas existentes antes de insertar, garantizando que correr `bun run db:seed-history` múltiples veces no genere duplicados.

---

## 4. Endpoints Expuestos

| Endpoint | Servicio | Descripción |
|---|---|---|
| `GET /api/history/mvps` | `getMvps()` | Lista `MVP` y `FMVP` ordenados cronológicamente con `league: 'NBA' \| 'ABA'`. |
| `GET /api/history/champions?league=all\|nba\|aba` | `getChampions()` | Ediciones NBA/ABA con campeón, subcampeón, serie, coach, FMVP y quinteto titular. |
| `GET /api/history/palmares?league=all\|nba\|aba` | `getPalmares()` | Ranking por franquicia con `totalTitles`, `nbaTitles`, `abaTitles` y años. |
| `GET /api/history/hall-of-fame` | `getHallOfFame()` | Miembros del Naismith Hall of Fame sincronizados desde `awards`. |
| `GET /api/history/all-star` | `getAllStarSelections()` | Selecciones All-Star y All-Star Game MVPs (`1951–2026`). |
| `GET /api/history/all-nba` | `getAllNbaSelections()` | Selecciones All-NBA (`1.º`/`2.º`/`3.º` Equipo) y All-ABA (`1949–2026`). |
| `GET /api/history/fact-of-the-day` | `getFactOfTheDay()` | Efeméride del día o fallback determinístico por `dayOfYear`. |
| `GET /api/teams/:id/hall-of-fame` | `getTeamHallOfFame()` | Salón de la Fama específico de una franquicia. |
| `GET /api/teams/:id/history` | `getTeamHistory()` | Respuesta consolidada para `/teams/[id]`: `profile`, `championships`, `finalsAppearances` y `hallOfFame`. |
| `GET /api/teams/:id/legends` | `getTeamLegends()` | Podio histórico de la franquicia (`bestPlayer` y `topThree` con logros y reseña). |
| `GET /api/history/iconic-squads` | `getIconicSquads()` | Equipos históricos icónicos NBA/ABA filtrables por `era`, `league` y `teamId`. |
| `GET /api/players/:id/awards` | `getPlayerAwards()` | Premios individuales agrupados por categoría y detalle cronológico. |
| `GET /api/players/:id/trajectory` | `getPlayerTrajectory()` | Trayectoria por franquicia (`tenures`), stats por etapa y tramos históricos agrupados. |
