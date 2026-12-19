# 🚀 Getting Started — Setup Local del BackEnd

> **Documento:** `docs/guides/01_GETTING_STARTED.md`

---

## 1. Requisitos Previos

| Herramienta | Versión Mínima | Verificación |
|---|---|---|
| **Bun** | `>= 1.5.0` | `bun -v` |
| **PostgreSQL** | `>= 15` (local o Docker) | `psql --version` |
| **Git** | Cualquier versión moderna | `git --version` |

---

## 2. Instalación Paso a Paso

### Paso 1 — Clonar e instalar dependencias
```bash
git clone https://github.com/agussantinelli/Promiedos-NBA-BackEnd.git
cd Promiedos-NBA-BackEnd
bun install
```

### Paso 2 — Crear la base de datos local PostgreSQL
```bash
# Opción Docker rápida (solo desarrollo local)
docker run --name promiedos-nba-pg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=promiedos_nba -p 5432:5432 -d postgres:16-alpine
```

### Paso 3 — Configurar variables de entorno (`.env`)
Bun carga `.env` automáticamente al ejecutar scripts. Crear `.env` en la raíz (ignorado por git):
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/promiedos_nba
PORT=3000
HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### Paso 4 — Aplicar migraciones Kysely
```bash
bun run db:migrate
```

### Paso 5 — Levantar el servidor de desarrollo
```bash
bun run dev
```

### Paso 6 — Verificar que la API responde
```bash
curl http://localhost:3000/health
# Esperado: {"status":"ok"}
```

---

## 3. Levantar en Paralelo con el FrontEnd

1. Dejar corriendo `bun run dev` en `Promiedos-NBA-BackEnd` (puerto `3000`).
2. En otra terminal, ir a `../Promiedos-NBA-FrontEnd` y ejecutar `pnpm dev` (puerto `5173`).
3. Confirmar que `CORS_ORIGIN=http://localhost:5173` coincide con la URL del FrontEnd.

---

## 4. Comandos Útiles del Día a Día

- `bun run typecheck` — Verifica tipos TypeScript (`tsc --noEmit`).
- `bun run build` — Genera el bundle de producción en `dist/`.
- `bun run start` — Ejecuta el bundle compilado (`dist/index.js`).
- `bun run test` — Ejecuta la suite de tests con `bun test`.
- `bun run format` — Formatea `src/**/*.ts` con Prettier.
- `bun run db:migrate` — Ejecuta migraciones pendientes en `src/db/migrations/`.
