# 🔄 Ingesta de Datos Externos NBA, Resiliencia y Caché

> **Documento:** `docs/tech/05_DATA_INGESTION_AND_CACHE.md` · **Contrato:** `src/providers/nba-provider.ts` · **Detalle de proveedores:** [`07_API_PROVIDERS.md`](./07_API_PROVIDERS.md)

---

## 1. Principio Rector: Nunca Bloquear al Usuario con APIs de Terceros

El FrontEnd **nunca** consulta APIs externas de la NBA ni provoca llamadas síncronas sin control desde cada request HTTP de usuario:
1. Un proceso desacoplado de ingesta sincroniza datos desde el proveedor externo NBA hacia **PostgreSQL** (`onConflictDoUpdate` idempotente).
2. Los endpoints públicos de `Promiedos-NBA-BackEnd` sirven siempre desde **Caché → PostgreSQL**, garantizando tiempos de respuesta predecibles (`< 200ms` p95) incluso si el proveedor externo sufre caídas o rate limits.

```mermaid
flowchart LR
    EXT["Proveedor Externo NBA"] -- "Adaptador Resiliente\n(Timeout + Retry + Rate Guard)" --> SYNC["Sync Jobs\n(src/providers/)"]
    SYNC -- "Upsert Idempotente" --> PG[("PostgreSQL")]
    USER["FrontEnd Request"] --> API["Elysia Routes"]
    API --> CACHE{"Cache Hit?"}
    CACHE -- "Sí" --> API
    CACHE -- "No" --> PG
    PG --> CACHE
```

---

## 2. Investigación y Selección de Proveedores en Tiempo Real (Fase 4)

| Proveedor | Costo / Límites | Tiempo Real (`live`, `clock`, boxscore) | Cobertura Standings / Broadcasters / Noticias | Rol Elegido en `NbaDataProvider` |
|---|---|---|---|---|
| **`cdn.nba.com` (feeds oficiales JSON)** | Gratis (CDN público sin API key) | Sí, tiempo real (`todaysScoreboard_00.json`, `boxscore_{id}.json`) | Incluye estado en vivo, parciales y broadcasters oficiales; requiere caché en servidor para evitar bloqueos de IP | **Fuente primaria en vivo** (marcadores, reloj, boxscores, broadcasters) detrás de `CacheStore` + PostgreSQL |
| **`balldontlie` (REST API)** | Gratis (`5 req/min`, API key) · Pagos para live/stats avanzadas | Solo en planes pagos | Excelente historial, equipos, jugadores y OpenAPI estable | **Fuente secundaria / histórica y fallback** |
| **`API-NBA` (API-Sports / RapidAPI)** | Gratis (`100 req/día`) | Restringido/retrasado en plan gratuito | Multi-liga (útil para Fase 13 y 17) + standings | **Candidato multi-liga** (Fase 13 y 17) |
| **ESPN / Feeds RSS NBA** | Gratis (feeds públicos) | Titulares y crónicas en minutos | Ideal para noticias en tiempo real (`/api/news`) | **Fuente de noticias** para Fase 5/8 |

> **Implementación activa (`EspnNbaDataProvider` + `RssNewsProvider`):** En la práctica, `cdn.nba.com` bloquea `fetch` nativo de Bun por TLS fingerprinting (`403`), por lo que [`EspnNbaDataProvider`](../../src/providers/espn-nba-provider.ts) actúa como proveedor primario en vivo para scoreboard, standings, broadcasters, rosters y schedule de últimos partidos, junto con [`RssNewsProvider`](../../src/providers/rss-news-provider.ts) para `/api/news`. Ver arquitectura y ejemplos en [`07_API_PROVIDERS.md`](./07_API_PROVIDERS.md).

---

## 3. Patrones de Resiliencia para `src/providers/`

Todo cliente externo que se implemente en Fase 3 deberá cumplir:
- **Adaptador Desacoplado:** Interfaz de dominio (`NbaDataProvider`) independiente del proveedor concreto (permite cambiar de API externa sin tocar `src/services/` ni `src/db/`).
- **Timeouts Estrictos:** `AbortSignal.timeout(8000)` en toda llamada HTTP externa.
- **Retries con Backoff Exponencial + Jitter:** Reintentar solo ante errores transitorios (`429`, `502`, `503`, `504`, timeout de red), con máximo 3 intentos y respetando `Retry-After`.
- **Circuit Breaker / Degradación Elegante:** Si el proveedor falla consecutivamente, pausar el polling temporalmente, registrar `warn/error` en Pino y seguir sirviendo el último estado válido almacenado en PostgreSQL.
- **Validación de Payloads Externos:** Nunca asumir que el JSON externo cumple el contrato; validar/sanitizar antes de persistir con Kysely.

---

## 3. Estrategia de Caché por Capas

- **MVP Inicial (Fase 3):** Caché en memoria con TTL acotado y tamaño máximo (ej.: LRU cache encapsulada detrás de una interfaz `CacheStore`).
- **Escala Multi-Instancia (Opcional / Fase 4+):** Migrar la implementación de `CacheStore` a **Redis / Upstash** sin alterar la lógica de `src/services/`.

| Clave de Caché (ejemplo) | TTL | Estrategia de Invalidación |
|---|---|---|
| `games:live` | `15s – 30s` | Expiración TTL o flush tras job de sync live |
| `games:date:<YYYY-MM-DD>` | `60s` (hoy) / `24h` (fechas pasadas cerradas) | Expiración TTL |
| `stats:leaders:<season>:<metric>` | `10m` | Invalidar al finalizar un partido |
| `teams:all` / `teams:<id>` | `6h` | Manual o post-sync de metadata |
| `history:<category>` | `24h` | Manual / post-temporada |
