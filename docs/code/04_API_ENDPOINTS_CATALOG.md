# 📡 Catálogo de Endpoints REST — Promiedos NBA

> **Documento:** `docs/code/04_API_ENDPOINTS_CATALOG.md` · **Convención base:** JSON sobre HTTPS · Prefijo de dominio `/api`

---

## 1. Convenciones de Contrato

- **Content-Type:** `application/json; charset=utf-8`.
- **Nombres de campos JSON:** `camelCase` en respuestas (mapeados automáticamente desde columnas `snake_case` de PostgreSQL vía `CamelCasePlugin` de Kysely).
- **Códigos HTTP estándar:**
  - `200 OK` — Consulta exitosa.
  - `400 Bad Request` / `422 Unprocessable Entity` — Parámetros o query inválidos (validado por TypeBox `t` en Elysia).
  - `404 Not Found` — Recurso inexistente (`team`, `player`, `game`).
  - `429 Too Many Requests` — Límite de tasa excedido (`Retry-After` en segundos, Fase 14 ✅).
  - `500 Internal Server Error` — Error inesperado en servidor.
  - `503 Service Unavailable` — Base de datos no lista en `/health/ready`.
- **Formato estándar de error:**
  ```json
  {
    "statusCode": 404,
    "error": "NOT_FOUND",
    "message": "Route not found",
    "requestId": "uuid"
  }
  ```

---

## 2. Endpoints de Sistema y Salud (`src/app.ts`)

| Método | Ruta | Estado | Descripción | Respuesta Ejemplo |
|---|---|---|---|---|
| `GET` | `/health` | ✅ Fase 0 | Verifica que el proceso Bun + Elysia está activo (liveness). | `{ "status": "ok" }` |
| `GET` | `/health/ready` | ✅ Fase 14 | Readiness probe: ejecuta `SELECT 1` contra PostgreSQL y devuelve `200` (`ready`) o `503` (`not_ready`). | `{ "status": "ready", "database": "up" }` |

---

## 3. Endpoints por Dominio (`/api/*`)

### 3.1 Partidos y Resultados (`src/routes/games/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/games/today` | — | ✅ Fase 2 / 12 | Partidos programados, en juego o finalizados de la jornada NBA actual (`{ date, games }`) con metadata de fase (`phase`, `roundLabel`, `isElimination`). |
| `GET` | `/api/games/by-date` | `?date=YYYY-MM-DD` (requerido) | ✅ Fase 2 / 12 | Partidos de una fecha específica con metadata de fase (`REGULAR`, `PLAY_IN`, `PLAYOFF`). |
| `GET` | `/api/games/:id` | `:id` (`integer > 0`) | ✅ Fase 6 | Detalle del partido, `homeRecord`/`awayRecord` (histórico al momento del partido si es `final`, actual si es `live`/`scheduled`), parciales por cuarto, `broadcasters` y `boxscore` completo (`titulares`, `suplentes`, `No jugaron`). |
| `GET` | `/api/games/live` | — | ✅ Fase 5 | Partidos con `status = 'live'` con marcador y reloj actualizados. |

### 3.2 Equipos, Posiciones y Franquicias (`src/routes/teams/` y `src/routes/standings/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/standings` | — | ✅ Fase 3 | Tabla de posiciones por conferencia (`east`, `west`) con `rank`, `played`, `wins`, `losses`, `winPct`, `gamesBehind` (`DJ`), `homeRecord`, `awayRecord` e `isNbaCupWinner`. |
| `GET` | `/api/standings/playoffs` | — | ✅ Fase 12 | Cuadro temporal de **Play-In y Playoffs** (`PROJECTED` / `ACTIVE`), `isPlayoffsDefault` automático al completarse `82` PJ o el `11` de abril, Play-In 1/2 y cruces de ambas conferencias + Finales NBA. |
| `GET` | `/api/teams` | `?conference=East\|West&division=...` | ✅ Fase 2 / 11 | Listado de las 30 franquicias NBA con coordenadas geográficas (`latitude`, `longitude`), `arena` y `arenaAddress`. |
| `GET` | `/api/teams/:id` | `:id` (`integer > 0`) | ✅ Fase 2 / 8 | Ficha de franquicia: ciudad, conferencia, división, estadio (`arenaImageUrl`), DT, logo y campeonatos. |
| `GET` | `/api/teams/:id/recent-games` | `:id`, `?limit=10` | ✅ Fase 5 / 11 | Últimos partidos finalizados de la franquicia (con auto-sync en paralelo de boxscores faltantes para poblar `topScorer`). |
| `GET` | `/api/teams/:id/roster` | `:id` (`integer > 0`) | ✅ Fase 5 | `headCoach` y plantel activo sincronizado desde ESPN (`player_team_tenures` con historial de traspasos). |
| `GET` | `/api/teams/:id/games` | `:id`, `?limit=82` | ✅ Fase 6 | Calendario y resultados completos de la franquicia en la temporada. |
| `GET` | `/api/teams/:id/stats` | `:id` | ✅ Fase 6 | Métricas de equipo en vivo (`ORtg`, `DRtg`, `Net Rtg`, `Pace`, `PPG`, `OPPG`, `TC%`, `3P%`, `TL%`, `RPG`, `APG`, `SPG`, `BPG`, `Stocks`) y líderes internos. |
| `GET` | `/api/teams/:id/hall-of-fame` | `:id` (`integer > 0`) | ✅ Fase 8.1 | Miembros del Hall of Fame vinculados a la franquicia (año de inducción y etapa). |
| `GET` | `/api/teams/:id/history` | `:id` (`integer > 0`) | ✅ Fase 8 / 9 | Respuesta consolidada para pestaña `Historia`: `profile`, `championships` (con `sixthManName`, `finalsMvpStats`, `lineup`), `finalsAppearances`, `hallOfFame`, `relocations`, `historicalLogos`, `retiredJerseys` y `rivalries`. |
| `GET` | `/api/teams/:id/legends` | `:id` (`integer > 0`) | ✅ Fase 12 | Podio histórico del club: `bestPlayer` (`#1`) y `topThree` leyendas con años en el club, promedios, logros y reseña en español. |

### 3.3 Noticias (`src/routes/news/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/news` | `?team=...&limit=20` | ✅ Fase 5 | Noticias NBA desde feeds RSS filtrables por franquicia. |

### 3.4 Jugadores y Estadísticas (`src/routes/players/` y `src/routes/stats/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/players` | `?teamId=...&search=...&page=1&limit=25` | ✅ Fase 2 / 6 | Listado paginado y filtrable de jugadores ordenado por puntos totales acumulados (`team.logoUrl` incluido). |
| `GET` | `/api/players/:id` | `:id` (`integer > 0`) | ✅ Fase 2 / 11 | Ficha biográfica completa (`photoUrl`, dorsal, posición, `birthPlace`, `nationality`, `weight`, `wingspan`, `draft*`, `college`, `experienceYears`, `shoots`) y equipo actual. |
| `GET` | `/api/players/:id/stats` | `:id` | ✅ Fase 6 | Promedios de temporada (`MPG`, `PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, `TC%`, `3P%`, `TL%`) y últimos 5–10 partidos (DB + `gameLog` de ESPN). |
| `GET` | `/api/players/:id/history` | `:id` (`integer > 0`) | ✅ Fase 9 | Vitrina histórica consolidada: premios (`awards`), totales (`All-Star`, `All-NBA`, `All-Defensive`, `HOF`), apariciones en Finales, récords y dorsales retirados. |
| `GET` | `/api/players/:id/awards` | `:id` (`integer > 0`) | ✅ Fase 11 | Palmarés y premios individuales agrupados por tipo (`summary`) y detalle cronológico (`awards`). |
| `GET` | `/api/players/:id/trajectory` | `:id` (`integer > 0`) | ✅ Fase 11 | Trayectoria completa por franquicia (`tenures`), estadísticas por etapa (`seasonStats`) y etapas históricas agrupadas (`historicalStints`). |
| `GET` | `/api/stats/leaders` | `?metric=ppg\|apg\|rpg\|bpg\|spg\|stocks\|fgPct\|fg3Pct&limit=20` | ✅ Fase 6 | Ranking en vivo de líderes NBA (`PJ`, `PPG`, `RPG`, `APG`, `SPG`, `BPG`, `Stocks`, `TC%`, `3P%`) desde ESPN `byathlete`. |
| `GET` | `/api/stats/mvp-tracker` | `?limit=10&format=json\|csv` | ✅ Fase 11 | **MVP Tracker propio de Promiedos NBA**: combina `PPG`, `APG`, `RPG`, `Stocks`, `TC%`, `3P%`, récord del equipo, puesto de conferencia y regla de 65 partidos. |

### 3.5 Historia y Logros (`src/routes/history/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/history/mvps` | — | ✅ Fase 8.1 | Ganadores históricos de `MVP` y `FMVP` con campo `league` (`'NBA' \| 'ABA'`) y franquicia. |
| `GET` | `/api/history/champions` | `?league=all\|nba\|aba` | ✅ Fase 8 / 9 | Historial completo de títulos **NBA (`1947–2026`) y ABA (`1968–1976`)**, resultados de Finales, `sixthManName`, `finalsMvpStats` y 100% de quintetos titulares (`1947–2026`). |
| `GET` | `/api/history/palmares` | `?league=all\|nba\|aba` | ✅ Fase 8.1 | Ranking agregado por continuidad de franquicia (`totalTitles`, `nbaTitles`, `abaTitles`, `years`). |
| `GET` | `/api/history/hall-of-fame` | — | ✅ Fase 8.1 | Miembros ingresados al Naismith Basketball Hall of Fame sincronizados desde `awards`. |
| `GET` | `/api/history/all-star` | — | ✅ Fase 8.1 | Selecciones All-Star y All-Star Game MVPs (`1951–2026`). |
| `GET` | `/api/history/all-nba` | — | ✅ Fase 8.1 | Selecciones `ALL_NBA_1`, `ALL_NBA_2`, `ALL_NBA_3` y All-ABA (`1949–2026`). |
| `GET` | `/api/history/all-defensive` | — | ✅ Fase 9 | Selecciones `ALL_DEF_1`, `ALL_DEF_2` y ABA All-Defensive (`1969–2026`). |
| `GET` | `/api/history/fact-of-the-day` | — | ✅ Fase 8.1 | **Dato del día**: efeméride NBA/ABA por fecha exacta con fallback determinístico `dayOfYear % count`. |
| `GET` | `/api/history/stories` | `?category=...&era=...&teamId=...` | ✅ Fase 10 | Listado filtrable de las `23` crónicas curadas NBA/ABA en español con franquicias protagonistas. |
| `GET` | `/api/history/stories/:slug` | `:slug` (`string`) | ✅ Fase 10 | Detalle completo en markdown de una crónica histórica con equipos vinculados. |
| `GET` | `/api/history/iconic-squads` | `?era=...&league=NBA\|ABA&teamId=...` | ✅ Fase 12 | Listado filtrable de los `25` equipos históricos icónicos NBA/ABA con récord, DT, resultado en Playoffs, quinteto titular, sexto hombre, legado y momento clave. |

---

> **Recordatorio (`readme-auto-sync`):** Al pasar cualquier endpoint de `⬜` a `✅`, documentar su esquema JSON de respuesta exacto y actualizar el `README.md`.
