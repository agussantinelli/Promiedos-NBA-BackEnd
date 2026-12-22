# 🔌 Proveedores de APIs Externas (`src/providers/`) — Promiedos NBA BackEnd

> **Documento:** `docs/tech/07_API_PROVIDERS.md` · **Carpeta:** [`src/providers/`](../../src/providers/) · **Contrato:** [`nba-provider.ts`](../../src/providers/nba-provider.ts)

---

## 1. Arquitectura de Proveedores (Por qué existe `src/providers/`)

Ninguna ruta ni servicio habla directamente con APIs externas usando `fetch`. Toda comunicación con el exterior está encapsulada detrás de la interfaz `NbaDataProvider` y del cliente HTTP resiliente en `src/providers/`:

```mermaid
flowchart LR
    Routes["Routes / Services\n(game, standing, team, news, live-sync)"] --> Contract["NbaDataProvider\n(src/providers/nba-provider.ts)"]
    Contract --> ESPN["EspnNbaDataProvider\n(Fuente primaria activa)"]
    Contract --> CDN["CdnNbaDataProvider\n(Adaptador alternativo)"]
    ESPN --> RSS["RssNewsProvider\n(Feeds RSS de noticias)"]
    ESPN --> HTTP["http-client.ts\n(Timeout 8s + Retry + Backoff)"]
    CDN --> HTTP
    RSS --> HTTP
    Routes --> Cache["MemoryCacheStore\n(LRU + TTL por tipo de dato)"]
```

### Ventajas de este diseño
1. **Desacoplamiento total:** Cambiar de ESPN a otra API (ej. `balldontlie` o `cdn.nba.com`) implica implementar `NbaDataProvider` sin tocar `services/`, `repositories/` ni `routes/`.
2. **Validación estricta en frontera:** Cada respuesta externa se valida con **TypeBox (`Value.Check`)** antes de entrar al dominio. Si un proveedor cambia su JSON, falla explícitamente con error legible en lugar de propagar `undefined`.
3. **Resiliencia uniforme:** Todos los proveedores comparten `fetchExternalJson` / `fetchExternalText` con timeout (`8000 ms`), reintentos en `429`/`502`/`503`/`504`, respeto del header `Retry-After` y backoff exponencial con jitter.
4. **Cero URLs hardcodeadas (`env-config`):** Todas las URLs base se inyectan desde `.env` mediante `loadEnv()`.

---

## 2. Contrato Unificado (`NbaDataProvider`)

Definido en [`src/providers/nba-provider.ts`](../../src/providers/nba-provider.ts):

```typescript
export interface NbaDataProvider {
  readonly name: string;
  fetchScoreboardByDate(dateStr: string): Promise<ExternalGameSnapshot[]>;
  fetchStandings(): Promise<ExternalTeamStanding[]>;
  fetchNews(limit?: number): Promise<ExternalNewsItem[]>;
  fetchTeamRoster?(teamAbbreviation: string): Promise<ExternalTeamRoster>;
  fetchTeamRecentGames?(teamAbbreviation: string, limit?: number): Promise<ExternalGameSnapshot[]>;
}
```

| Método | DTO Retornado | Consumido por |
|---|---|---|
| `fetchScoreboardByDate(dateStr)` | `ExternalGameSnapshot[]` | `LiveSyncService.syncDate` (`/api/games/today`, `/by-date`) |
| `fetchStandings()` | `ExternalTeamStanding[]` | `getStandings` (`/api/standings`) |
| `fetchNews(limit)` | `ExternalNewsItem[]` | `NewsService.getNews` (`/api/news`) |
| `fetchTeamRoster(abbr)` | `ExternalTeamRoster` | `getTeamRoster` (`/api/teams/:id/roster`) |
| `fetchTeamRecentGames(abbr, limit)` | `ExternalGameSnapshot[]` | `LiveSyncService.syncTeamRecentGames` (`/api/teams/:id/recent-games`, `/games`) |
| `fetchGameBoxscore(externalId)` | `ExternalGameBoxscore \| null` | `getGameBoxscore` (`/api/games/:id`) |
| `fetchGameTeamRecords(externalId)` | `ExternalGameTeamRecords \| null` | `getGameTeamRecords` (`/api/games/:id`) |
| `fetchTeamSeasonStats(abbr)` | `ExternalTeamSeasonStats \| null` | `getTeamStatsSummary` (`/api/teams/:id/stats`) |
| `fetchLeagueLeaders()` | `ExternalLeagueLeader[]` | `getStatsLeaders` (`/api/stats/leaders`) |
| `fetchPlayerSeasonStats(externalId)` | `ExternalPlayerSeasonStats \| null` | `getPlayerStats` (`/api/players/:id/stats`) |

---

## 3. Proveedores Implementados

### 3.1 `EspnNbaDataProvider` (Fuente Primaria Activa)
Archivo: [`src/providers/espn-nba-provider.ts`](../../src/providers/espn-nba-provider.ts)

Se eligió **ESPN Public Site API** como fuente primaria activa porque responde `200 OK` desde `fetch` nativo de Bun (con `User-Agent` de navegador), mientras que `cdn.nba.com` bloquea clientes no-browser por TLS fingerprinting (`403 Forbidden`).

#### Variables de entorno consumidas
| Variable `.env` | Endpoint ESPN | Uso |
|---|---|---|
| `NBA_SCOREBOARD_URL` | `.../basketball/nba/scoreboard` | Partidos por fecha (`?dates=YYYYMMDD`), marcador, cuarto, reloj, parciales y `broadcasts` |
| `NBA_STANDINGS_URL` | `.../v2/sports/basketball/nba/standings` | Tabla Este/Oeste, `wins`, `losses`, `oppg` (`avgPointsAgainst`), `Home`, `Road`, `Last Ten Games`, `streak` |
| `NBA_ROSTER_BASE_URL` | `.../basketball/nba/teams` | Base para `/{slug}/roster` (DT + jugadores), `/{slug}/schedule` (partidos) y `/{slug}/statistics` (métricas de equipo, `Pace` y `ORtg`) |
| `NBA_GAME_SUMMARY_URL` | `.../basketball/nba/summary` | Boxscore completo (`?event={externalId}`) y récords históricos al momento del partido |
| `NBA_LEADERS_URL` | `.../nba/statistics/byathlete` | Líderes completos de temporada (`PJ`, `PPG`, `RPG`, `APG`, `SPG`, `BPG`, `Stocks`, `TC%`, `3P%`) |
| `NBA_ATHLETE_OVERVIEW_BASE_URL` | `.../nba/athletes` | Promedios de temporada + `gameLog` (últimos partidos) vía `/{id}/overview` |

#### Normalización de abreviaturas
ESPN utiliza slugs cortos para 6 franquicias; `EspnNbaDataProvider` normaliza bidireccionalmente al estándar NBA de 3 letras almacenado en PostgreSQL:

| Estándar NBA (DB) | Slug / Abreviatura ESPN |
|---|---|
| `GSW` | `GS` / `gs` |
| `NOP` | `NO` / `no` |
| `NYK` | `NY` / `ny` |
| `SAS` | `SA` / `sa` |
| `UTA` | `UTAH` / `utah` |
| `WAS` | `WSH` / `wsh` |

#### Mapeo de transmisiones para Argentina (`mapArgentinaBroadcaster`)
Las transmisiones estadounidenses inaccesibles en Argentina (ej. señales regionales *RSN*, *FanDuel SN*, *NBC Sports Regional*, *NBATV* sin señal local) se filtran para evitar ruido en UI, dejando señales relevantes para Argentina:
- `ESPN` / `ESPN2` / `ESPN Deportes` → `ESPN` (`national`)
- `Disney+` → `Disney+` (`streaming`)
- `ABC` → `ABC / ESPN` (`national`)
- `Prime Video` / `Amazon` → `Prime Video` (`streaming`)
- `TNT` / `truTV` / `Max` → `TNT / Max` (`national`)
- Fallback cuando hay transmisiones en la API pero ninguna local: `NBA League Pass` (`streaming`).

#### Sincronización de Roster y Traspasos (`fetchTeamRoster`)
1. Consulta `GET {NBA_ROSTER_BASE_URL}/{slug}/roster`.
2. Extrae `coach[0]` (`headCoach`) y `athletes` (`externalId`, `firstName`, `lastName`, `position`, `jerseyNumber`, `birthDate` `YYYY-MM-DD`, `height` convertida de `feet' inches"` a metros `X.XX m`, y `photoUrl`).
3. En [`teamRepository.syncRoster`](../../src/repositories/team-repository.ts):
   - Hace **upsert** de cada jugador por `players.external_id`.
   - Si el jugador tenía un vínculo activo (`is_active = true`) en **otro equipo** (traspaso/trade), cierra esa etapa (`is_active = false`, `left_at = now()`) y abre una nueva en el equipo actual en `player_team_tenures`.
   - Si un jugador dejó el plantel, cierra su vínculo activo en ese equipo sin borrar su historial.

#### Sincronización de Últimos Partidos (`fetchTeamRecentGames`)
1. Consulta `GET {NBA_ROSTER_BASE_URL}/{slug}/schedule`.
2. Filtra eventos con `status.type.completed === true` (o `state === 'post'`), extrae `homeScore` / `awayScore`, ordena descendente por `scheduledAt` y toma `limit` partidos.
3. `LiveSyncService.syncTeamRecentGames` hace upsert en `games` preservando `quarterScores` y `broadcasters` si ya existían de `syncDate`.

---

### 3.2 `CdnNbaDataProvider` (Adaptador Alternativo)
Archivo: [`src/providers/cdn-nba-provider.ts`](../../src/providers/cdn-nba-provider.ts)

Implementa `NbaDataProvider` contra `cdn.nba.com` (`scoreboard`, `standings`) con validación TypeBox (`CdnScoreboardSchema`, `CdnStandingsSchema`) y detección de `isNbaCupWinner`. Se mantiene desacoplado y testeado en [`cdn-nba-provider.spec.ts`](../../src/providers/tests/cdn-nba-provider.spec.ts) como adaptador alternativo si se utiliza vía proxy/worker externo.

---

### 3.3 `RssNewsProvider` (Noticias NBA)
Archivo: [`src/providers/rss-news-provider.ts`](../../src/providers/rss-news-provider.ts)

Parsea feeds RSS oficiales configurados en `NBA_NEWS_RSS_URLS` (lista separada por comas en `.env`), extrae `title`, `summary`, `url`, `source`, `publishedAt` y detecta automáticamente menciones a las 30 franquicias (`teamAbbreviations`) para alimentar `GET /api/news?team=BOS`.

---

## 4. Cliente HTTP Resiliente (`http-client.ts`)

Archivo: [`src/providers/http-client.ts`](../../src/providers/http-client.ts)

```typescript
const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);
const DEFAULT_TIMEOUT_MS = 8000;
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_BASE_DELAY_MS = 300;
```

- **Timeout por intento:** `AbortSignal.timeout(8000)` para evitar sockets colgados.
- **Errores no reintentables (`400`, `404`, etc.):** Lanza `ExternalHttpError` inmediatamente sin malgastar reintentos.
- **Errores transitorios (`429`, `502`, `503`, `504` o fallo de red):**
  - Si llega header `Retry-After` (segundos o fecha HTTP), respeta exactamente esa espera.
  - Caso contrario aplica **exponential backoff + jitter**: `baseDelayMs * 2^attempt + random(0, baseDelayMs)`.
- **Testabilidad:** Acepta `fetchFn`, `sleepFn` y `randomFn` inyectables para tests deterministas en milisegundos.

---

## 5. Caché en Memoria (`cache-store.ts`)

Archivo: [`src/providers/cache-store.ts`](../../src/providers/cache-store.ts)

Implementa `MemoryCacheStore` (capacidad máxima `500` entradas, política **LRU** por orden de inserción en `Map` y expiración por TTL):

```typescript
export const CACHE_TTL_MS = {
  LIVE_GAMES: 20_000,     // 20 s — partidos en juego
  TODAY_GAMES: 60_000,    // 1 min — jornada actual
  PAST_GAMES: 86_400_000, // 24 h — fechas pasadas cerradas
  STANDINGS: 300_000,     // 5 min — posiciones y últimos partidos por equipo
  NEWS: 300_000,          // 5 min — feeds RSS
  TEAMS: 21_600_000,      // 6 h — rosters sincronizados
  HISTORY: 86_400_000,    // 24 h — datos históricos
} as const;
```

> **Inmutabilidad entre syncs:** `LiveSyncService.syncDate` invalida explícitamente `games:live` y `games:date:{dateStr}` tras persistir en PostgreSQL.

---

## 6. Testing de Proveedores (`src/providers/tests/`)

Todos los adaptadores tienen cobertura unitaria sin red real inyectando `fetchFn` mockeados:
- [`http-client.spec.ts`](../../src/providers/tests/http-client.spec.ts): `200 OK`, `429` con `Retry-After`, `503` con backoff + jitter, no-retry en `404` y errores de red.
- [`espn-nba-provider.spec.ts`](../../src/providers/tests/espn-nba-provider.spec.ts): scoreboard, standings (`Home`/`Road`, `L10`, `streak`), roster (`coach`, altura en metros, bio) y schedule de últimos partidos.
- [`cdn-nba-provider.spec.ts`](../../src/providers/tests/cdn-nba-provider.spec.ts): mapeo scoreboard, validación TypeBox ante payloads malformados y standings con flag NBA Cup.
- [`rss-news-provider.spec.ts`](../../src/providers/tests/rss-news-provider.spec.ts): parsing de RSS, detección de equipos mencionados y límite.
- [`cache-store.spec.ts`](../../src/providers/tests/cache-store.spec.ts): TTL, invalidación, evicción LRU y limpieza.
