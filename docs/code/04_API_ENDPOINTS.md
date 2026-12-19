# 📡 Catálogo de Endpoints REST — Promiedos NBA

> **Documento:** `docs/code/04_API_ENDPOINTS.md` · **Convención base:** JSON sobre HTTPS · Prefijo de dominio `/api`

---

## 1. Convenciones de Contrato

- **Content-Type:** `application/json; charset=utf-8`.
- **Nombres de campos JSON:** `camelCase` en respuestas (mapeados automáticamente desde columnas `snake_case` de PostgreSQL vía `CamelCasePlugin` de Kysely).
- **Códigos HTTP estándar:**
  - `200 OK` — Consulta exitosa.
  - `400 Bad Request` / `422 Unprocessable Entity` — Parámetros o query inválidos (validado por TypeBox `t` en Elysia).
  - `404 Not Found` — Recurso inexistente (`team`, `player`, `game`).
  - `429 Too Many Requests` — Límite de tasa excedido (Fase 4).
  - `500 Internal Server Error` — Error inesperado en servidor.
- **Formato estándar de error:**
  ```json
  {
    "statusCode": 404,
    "error": "Not Found",
    "message": "Game not found"
  }
  ```

---

## 2. Endpoints Implementados (Fase 0)

### Sistema / Salud
| Método | Ruta | Estado | Descripción | Respuesta Ejemplo |
|---|---|---|---|---|
| `GET` | `/health` | ✅ Implementado (`src/index.ts`) | Verifica que el proceso Bun + Elysia está activo (liveness). | `{ "status": "ok" }` |

---

## 3. Endpoints Planificados por Dominio (Fases 1–4)

### 3.1 Salud Extendida (Fase 4)
| Método | Ruta | Estado | Descripción |
|---|---|---|---|
| `GET` | `/health/ready` | ⬜ Fase 4 | Readiness probe: ejecuta `SELECT 1` contra PostgreSQL y devuelve `200` o `503`. |

### 3.2 Partidos y Resultados (`src/routes/games/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/games/today` | — | ⬜ Fase 1 | Partidos programados, en juego o finalizados de la jornada NBA actual. |
| `GET` | `/api/games/by-date` | `?date=YYYY-MM-DD` (requerido) | ⬜ Fase 1 | Partidos de una fecha específica. |
| `GET` | `/api/games/:id` | `:id` (`integer > 0`) | ⬜ Fase 1 / 2 | Detalle completo del partido, parciales por cuarto, boxscore y líderes. |
| `GET` | `/api/games/live` | — | ⬜ Fase 3 | Partidos con `status = 'live'` con marcador y reloj actualizados. |

### 3.3 Equipos / Franquicias (`src/routes/teams/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/teams` | `?conference=East\|West&division=...` | ⬜ Fase 1 | Listado de las 30 franquicias NBA. |
| `GET` | `/api/teams/:id` | `:id` (`integer > 0`) | ⬜ Fase 1 / 2 | Ficha de franquicia: ciudad, conferencia, división, estadio, campeonatos e idiosincrasia. |
| `GET` | `/api/teams/:id/stats` | `:id`, `?season=2025-26` | ⬜ Fase 2 | Estadísticas agregadas y récord del equipo en la temporada. |

### 3.4 Jugadores y Estadísticas (`src/routes/players/` y `src/routes/stats/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/players` | `?teamId=...&search=...&page=1&limit=25` | ⬜ Fase 1 | Listado paginado y filtrable de jugadores. |
| `GET` | `/api/players/:id` | `:id` (`integer > 0`) | ⬜ Fase 1 | Ficha biográfica y equipo actual del jugador. |
| `GET` | `/api/players/:id/stats` | `:id`, `?season=2025-26` | ⬜ Fase 2 | Promedios y totales por temporada (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, `MPG`). |
| `GET` | `/api/stats/leaders` | `?metric=ppg\|apg\|rpg\|bpg\|spg\|stocks&season=...&limit=20` | ⬜ Fase 2 | Ranking de líderes estadísticos de la temporada por métrica. |

### 3.5 Historia y Logros (`src/routes/history/`)
| Método | Ruta | Query / Params | Estado | Descripción |
|---|---|---|---|---|
| `GET` | `/api/history/mvps` | `?from=...&to=...` | ⬜ Fase 2 | Ganadores históricos del premio MVP por temporada. |
| `GET` | `/api/history/champions` | `?from=...&to=...` | ⬜ Fase 2 | Campeones históricos de la NBA y resultados de Finales. |
| `GET` | `/api/history/hall-of-fame` | `?year=...` | ⬜ Fase 2 | Miembros ingresados al Naismith Basketball Hall of Fame. |
| `GET` | `/api/history/all-star` | `?season=...` | ⬜ Fase 2 | Participaciones y MVPs del All-Star Game. |

---

> **Recordatorio (`readme-auto-sync`):** Al pasar cualquier endpoint de `⬜` a `✅`, documentar su esquema JSON de respuesta exacto y actualizar el `README.md`.
