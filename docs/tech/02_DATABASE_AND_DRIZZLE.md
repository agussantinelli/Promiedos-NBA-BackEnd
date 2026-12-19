# 🗄️ Base de Datos, Drizzle ORM y Estrategia de Migraciones

> **Documento:** `docs/tech/02_DATABASE_AND_DRIZZLE.md` · **Archivos clave:** [`drizzle.config.ts`](../../drizzle.config.ts), [`src/db/index.ts`](../../src/db/index.ts), [`src/db/schema.ts`](../../src/db/schema.ts)

---

## 1. Configuración Actual de Conexión

- **Motor:** PostgreSQL `>= 15`.
- **Driver:** `postgres` (`postgres-js ^3.4.7`).
- **ORM:** `drizzle-orm ^0.44.0` inicializado con el schema completo para habilitar Relational Queries:
  ```ts
  const client = postgres(process.env.DATABASE_URL!);
  export const db = drizzle(client, { schema });
  ```
- **Configuración de Drizzle Kit (`drizzle.config.ts`):**
  - `dialect: 'postgresql'`
  - `schema: './src/db/schema.ts'`
  - `out: './drizzle'`
  - `dbCredentials.url: process.env.DATABASE_URL!`

> **Nota sobre `.gitignore`:** Actualmente `drizzle/` figura en `.gitignore` durante Fase 0 (prototipado inicial). Al generar la primera migración oficial en **Fase 1**, deberá removerse `drizzle/` de `.gitignore` para versionar las migraciones SQL en Git y garantizar deploys deterministas.

---

## 2. Flujo de Migraciones

1. Modificar o agregar tablas en `src/db/schema.ts` respetando `snake_case` SQL y `camelCase` TS.
2. Ejecutar `pnpm db:generate` para generar el archivo `.sql` incremental en `drizzle/`.
3. Inspeccionar manualmente el SQL generado (verificar que no haya `DROP` accidentales ni pérdida de datos).
4. Aplicar localmente con `pnpm db:migrate`.
5. Verificar visualmente si hace falta con `pnpm db:studio`.

---

## 3. Pool de Conexiones y Producción

En evolución hacia producción (Fase 4), configurar `postgres(process.env.DATABASE_URL!, options)` con:
- `max`: límite de conexiones acorde al tier de PostgreSQL gestionado (ej.: `10` en contenedor tradicional o menor con pooler Neon/PgBouncer).
- `idle_timeout` y `connect_timeout` explícitos para evitar conexiones colgadas.
- `ssl: 'require'` (o `?sslmode=require` en `DATABASE_URL`) para tráfico cifrado en cloud.
- Cierre ordenado (`await client.end()`) en hooks de apagado (`SIGTERM` / `SIGINT`).

---

## 4. Indexación y Rendimiento

Al entrar en Fase 1 y Fase 2, añadir índices clave en `src/db/schema.ts`:
- `games`: índice en `scheduled_at` y `status` (acelera `/api/games/today`, `/by-date` y `/live`).
- `players`: índice en `team_id` y búsqueda normalizada por nombre/apellido.
- `player_stats`: índice compuesto único `(player_id, game_id)` para evitar boxscores duplicados y acelerar joins por partido.
- `teams`: índice único existente en `abbreviation`.
