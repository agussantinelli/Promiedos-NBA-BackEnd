---
name: api-providers
description: Reglas obligatorias para proveedores externos de datos NBA (src/providers/), cliente HTTP resiliente, validación TypeBox y caché TTL en Promiedos-NBA BackEnd.
---

# 🔌 Promiedos-NBA BackEnd — API Providers

Directrices obligatorias para integrar APIs externas (ESPN, CDN NBA, feeds RSS o futuros proveedores multi-liga) dentro de `src/providers/`.

## 📏 Reglas Obligatorias

1. **Contrato Único (`NbaDataProvider`):** Todo proveedor externo debe implementar `NbaDataProvider` en `src/providers/nba-provider.ts`. Prohibido acoplar `src/services/` o `src/routes/` a payloads crudos de terceros.
2. **Cliente HTTP Resiliente (`http-client.ts`):** Toda llamada HTTP externa debe pasar por `fetchExternalJson` o `fetchExternalText` (`AbortSignal.timeout(8000)`, reintentos en `429`/`502`/`503`/`504`, respeto de `Retry-After`, exponential backoff + jitter). Prohibido usar `fetch()` suelto sin timeout ni reintentos.
3. **Validación TypeBox en Frontera:** Validar todo JSON externo con `Value.Check(Schema, payload)` antes de mapearlo a DTOs internos (`ExternalGameSnapshot`, `ExternalTeamStanding`, `ExternalTeamRoster`).
4. **Cero URLs Hardcodeadas (`env-config`):** Leer todas las URLs externas (`NBA_SCOREBOARD_URL`, `NBA_STANDINGS_URL`, `NBA_ROSTER_BASE_URL`, `NBA_NEWS_RSS_URLS`) desde `loadEnv()`, jamás hardcodeadas en `src/`.
5. **Caché TTL (`cache-store.ts`):** Usar `MemoryCacheStore` (`CACHE_TTL_MS`) para evitar saturar proveedores externos e invalidar explícitamente claves afectadas tras sincronizaciones (`games:live`, `games:date:*`).
6. **Normalización y Filtros Regionales:**
   - Mapear abreviaturas externas al estándar NBA de 3 letras (`GS->GSW`, `NO->NOP`, `NY->NYK`, `SA->SAS`, `UTAH->UTA`, `WSH->WAS`).
   - Filtrar señales de TV regionales estadounidenses inaccesibles en Argentina (`mapArgentinaBroadcaster`), conservando `ESPN`, `Disney+`, `ABC / ESPN`, `Prime Video`, `TNT / Max` y fallback `NBA League Pass`.
7. **Tests Unitarios 1:1:** Todo archivo en `src/providers/` debe tener su `.spec.ts` hermano en `src/providers/tests/` usando `fetchFn` mockeado (sin red real).

## ✅ Checklist de Verificación

- [ ] Implementa `NbaDataProvider` sin exponer tipos crudos del proveedor.
- [ ] Usa `fetchExternalJson` / `fetchExternalText` + `Value.Check` TypeBox.
- [ ] URLs leídas desde `loadEnv()`.
- [ ] Tests en `src/providers/tests/*.spec.ts` cubriendo éxito, payload malformado y errores HTTP.
