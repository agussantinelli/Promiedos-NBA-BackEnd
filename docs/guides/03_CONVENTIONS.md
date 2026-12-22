# 📏 Convenciones de Código y Buenas Prácticas — BackEnd

> **Documento:** `docs/guides/03_CONVENTIONS.md` · **Skills:** [`code-quality`](../../.agent/skills/code-quality/SKILL.md), [`naming-conventions`](../../.agent/skills/naming-conventions/SKILL.md), [`bun`](../../.agent/skills/bun/SKILL.md), [`elysia`](../../.agent/skills/elysia/SKILL.md), [`kysely`](../../.agent/skills/kysely/SKILL.md)

---

## 1. Convenciones de Nombres

| Elemento | Convención | Ejemplo Correcto |
|---|---|---|
| Directorios | `kebab-case` | `src/routes/player-stats/` |
| Archivos TS | `kebab-case` | `game-service.ts`, `game-service.spec.ts` |
| Schema DB | archivo único | `src/db/schema.ts` |
| Tablas y columnas SQL | `snake_case` | `player_stats`, `home_team_id`, `scheduled_at` |
| Variables, funciones y propiedades TS | `camelCase` | `getGameById`, `homeScore`, `playerStats` |
| Tipos e interfaces TS | `PascalCase` | `GameDetailDto`, `PlayerSeasonStats` |
| Constantes globales | `UPPER_SNAKE_CASE` | `DEFAULT_PORT`, `MAX_RETRY_ATTEMPTS` |

---

## 2. Política Zero-Noise y Calidad

1. **Sin Comentarios en Código Productivo:** Escribir nombres de funciones, variables y tipos autoexplicativos en lugar de comentarios explicativos.
2. **Sin Código Muerto:** Eliminar imports sin usar, funciones huérfanas y bloques comentados antes de commitear.
3. **TypeScript Strict (`strict: true`):** Prohibido el uso de `any`; utilizar tipos explícitos, genéricos o `unknown` con type guards.
4. **ESM + Bun (`moduleResolution: "bundler"`):** Usar `import/export` limpios sin necesidad de extensión `.js` en imports relativos internos.
5. **SOLID y Funciones Pequeñas:** Una función realiza una sola responsabilidad; extraer lógica repetida a helpers puros en `src/utils/`.
6. **Formato Automático:** Respetar `.prettierrc` (`singleQuote: true`, `trailingComma: "all"`) ejecutando `bun run format`.

---

## 3. Reglas de Capas Elysia + Kysely

- **Handlers en `src/routes/`:** Definen rutas y schemas TypeBox (`t`), invocan un servicio y retornan el resultado.
- **Servicios en `src/services/`:** Contienen queries Kysely, cálculos de dominio NBA y manejo de caché. Nunca importan objetos HTTP de Elysia.
- **Variables de entorno:** Bun carga `.env` automáticamente; leer desde `process.env` o `Bun.env`.

---

## 4. Sincronización Documental

Antes de dar por terminada una tarea, verificar [`readme-auto-sync`](../../.agent/skills/readme-auto-sync/SKILL.md):
- ¿Cambiaron archivos o carpetas? → Actualizar `README.md` y `.agent/AGENTS.md`.
- ¿Cambió el schema o los endpoints? → Actualizar `docs/code/02_DOMAIN_AND_PERSISTENCE.md` y `04_API_ENDPOINTS_CATALOG.md`.
- ¿Avanzó una fase o cambió el conteo de tests? → Actualizar `../Promiedos-NBA-FrontEnd/ROADMAP.md`, `README.md` y `docs/guides/02_TESTING.md`.
