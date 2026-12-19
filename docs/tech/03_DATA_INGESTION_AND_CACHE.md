# 🔄 Ingesta de Datos Externos NBA, Resiliencia y Caché

> **Documento:** `docs/tech/03_DATA_INGESTION_AND_CACHE.md` · **Fase de implementación:** Fase 3 (Diseño arquitectónico base definido desde Fase 0)

---

## 1. Principio Rector: Nunca Bloquear al Usuario con APIs de Terceros

El FrontEnd **nunca** consulta APIs externas de la NBA ni provoca llamadas síncronas sin control desde cada request HTTP de usuario:
1. Un proceso desacoplado de ingesta sincroniza datos desde el proveedor externo NBA hacia **PostgreSQL** (`onConflictDoUpdate` idempotente).
2. Los endpoints públicos de `Promiedos-NBA-BackEnd` sirven siempre desde **Caché → PostgreSQL**, garantizando tiempos de respuesta predecibles (`< 200ms` p95) incluso si el proveedor externo sufre caídas o rate limits.

```mermaid
flowchart LR
    EXT["Proveedor Externo NBA"] -- "Adaptador Resiliente\n(Timeout + Retry + Rate Guard)" --> SYNC["Sync Jobs\n(src/integrations/)"]
    SYNC -- "Upsert Idempotente" --> PG[("PostgreSQL")]
    USER["FrontEnd Request"] --> API["Fastify Routes"]
    API --> CACHE{"Cache Hit?"}
    CACHE -- "Sí" --> API
    CACHE -- "No" --> PG
    PG --> CACHE
```

---

## 2. Patrones de Resiliencia para `src/integrations/`

Todo cliente externo que se implemente en Fase 3 deberá cumplir:
- **Adaptador Desacoplado:** Interfaz de dominio (`NbaDataProvider`) independiente del proveedor concreto (permite cambiar de API externa sin tocar `src/services/` ni `src/db/`).
- **Timeouts Estrictos:** `AbortSignal.timeout(8000)` en toda llamada HTTP externa.
- **Retries con Backoff Exponencial + Jitter:** Reintentar solo ante errores transitorios (`429`, `502`, `503`, `504`, timeout de red), con máximo 3 intentos y respetando `Retry-After`.
- **Circuit Breaker / Degradación Elegante:** Si el proveedor falla consecutivamente, pausar el polling temporalmente, registrar `warn/error` en Pino y seguir sirviendo el último estado válido almacenado en PostgreSQL.
- **Validación de Payloads Externos:** Nunca asumir que el JSON externo cumple el contrato; validar/sanitizar antes de persistir en Drizzle.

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
