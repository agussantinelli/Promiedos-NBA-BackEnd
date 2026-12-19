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
   - **Promedios (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `MPG`):** Dividir por partidos jugados (`gamesPlayed > 0`). Si `gamesPlayed === 0`, devolver `0` (nunca `NaN` ni `Infinity`).
   - **Redondeo:** Mantener precisión interna en `number` y redondear consistentemente a 1 decimal (o 2 en porcentajes) en los DTOs de salida.
4. **Zonas Horarias:** Almacenar timestamps en UTC (`timestamp with time zone` recomendado en evolución de Fase 1) y resolver filtros por fecha (`by-date?date=YYYY-MM-DD`) con criterio explícito de jornada NBA (ET / America/New_York para partidos nocturnos).
5. **Preparación Multi-Liga:** Evitar hardcodear reglas exclusivas de NBA (como 48 minutos por partido) en utilidades genéricas; parametrizar por liga para habilitar Fase 5 (FIBA 40 min, EuroLeague, ACB, LNB).

## ✅ Checklist de Verificación

- [ ] División por cero protegida en todas las métricas derivadas.
- [ ] Estados de partido validados por enum/schema.
- [ ] Cálculos estadísticos aislados en funciones puras con test unitario 1:1.
