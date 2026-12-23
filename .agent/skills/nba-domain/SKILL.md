---
name: nba-domain
description: Reglas del dominio de baloncesto y NBA (entidades, métricas estadísticas, Stocks, estados de partido y escalabilidad multi-liga) en Promiedos-NBA BackEnd.
---

# 🏀 Promiedos-NBA BackEnd — Dominio NBA

Directrices de negocio para mantener consistencia semántica y matemática en todo el dominio de baloncesto.

## 📏 Reglas Obligatorias

1. **Estados de Partido Canónicos:** Un partido (`games.status`) solo puede tomar los valores `'scheduled' | 'live' | 'final'` (y opcionalmente `'postponed'` si se incorpora en Fase 3). No inventar alias arbitrarios.
2. **Conferencias y Divisiones:** `teams.conference` acepta únicamente `'East' | 'West'` para NBA; las siglas (`abbreviation`) son únicas en mayúsculas de 3 letras (ej.: `LAL`, `BOS`, `DEN`).
3. **Fórmulas Estadísticas Deterministas:**
   - **Stocks:** `steals + blocks` (por partido o promedio por partido: `SPG + BPG`).
   - **Promedios (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `MPG`, `OPPG`):** Dividir por partidos jugados (`gamesPlayed > 0`). Si `gamesPlayed === 0`, devolver `0` (nunca `NaN` ni `Infinity`).
   - **Métricas Avanzadas de Equipo:**
     - **Pace (Posesiones/PJ):** `FGA + 0.44 * FTA - ORB + TOV`.
     - **Rating Ofensivo (`ORtg`):** `(PPG / Pace) * 100`.
     - **Rating Defensivo (`DRtg`):** `(OPPG / Pace) * 100`.
     - **Net Rating (`Net Rtg`):** `ORtg - DRtg`.
   - **Porcentajes de Tiro (`TC%`, `3P%`, `TL%`):** `(made / attempted) * 100` (protegido contra `attempted === 0 => 0`).
   - **Redondeo:** Mantener precisión interna en `number` y redondear consistentemente a 1 decimal (o 2 en porcentajes) en los DTOs de salida.
4. **Zonas Horarias (Argentina UTC-3):** Almacenar timestamps en UTC (`TIMESTAMPTZ`) y resolver la jornada actual (`today`) y filtros por fecha (`by-date?date=YYYY-MM-DD`) usando **`America/Argentina/Buenos_Aires`** en `src/utils/nba-date.ts`.
5. **Historial de Planteles y Traspasos (`player_team_tenures`):** Nunca sobrescribir el historial de un jugador al ser traspasado; cerrar su etapa activa anterior (`is_active = false`, `left_at`) y abrir una nueva etapa activa en el equipo destino.
6. **Identidad Histórica y Continuidad NBA/ABA:**
   - Separar jugadores activos de leyendas históricas mediante `players.is_active` (`true`/`false`) y `players.era` (`'NBA' | 'ABA' | 'BOTH'`); `findRosterPlayers` filtra `is_active = true` para no contaminar planteles actuales.
   - En `championships`, separar `franchise_id` (continuidad de franquicia, ej. Minneapolis → LAL, Syracuse → PHI, Seattle → OKC, Pacers/Nets ABA) de `team_name_at_time`; franquicias extintas (*Baltimore Bullets 1948*, *Kentucky Colonels*, etc.) llevan `franchise_id = null`.
   - En `daily_facts`, si no hay efeméride exacta para `(month, day)`, aplicar fallback determinístico por `day_of_year % count`.
7. **Preparación Multi-Liga:** Evitar hardcodear reglas exclusivas de NBA (como 48 minutos por partido) en utilidades genéricas; parametrizar por liga (`leagues.quarter_minutes`) para habilitar Fase 13 y Fase 17 (FIBA 40 min, EuroLeague, ACB, LNB).

## ✅ Checklist de Verificación

- [ ] División por cero protegida en todas las métricas derivadas.
- [ ] Estados de partido validados por enum/schema.
- [ ] Cálculos estadísticos aislados en funciones puras con test unitario 1:1.
