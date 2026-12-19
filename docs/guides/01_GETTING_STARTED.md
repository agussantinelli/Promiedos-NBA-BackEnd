# 🚀 Getting Started — Setup Local del BackEnd

> **Documento:** `docs/guides/01_GETTING_STARTED.md`

---

## 1. Requisitos Previos

| Herramienta | Versión Mínima | Verificación |
|---|---|---|
| **Node.js** | `>= 22.x` | `node -v` |
| **pnpm** | `>= 9.x` | `pnpm -v` |
| **PostgreSQL** | `>= 15` (local o Docker) | `psql --version` |
| **Git** | Cualquier versión moderna | `git --version` |

---

## 2. Instalación Paso a Paso

### Paso 1 — Clonar e instalar dependencias
```bash
git clone https://github.com/agussantinelli/Promiedos-NBA-BackEnd.git
cd Promiedos-NBA-BackEnd
pnpm install
```

### Paso 2 — Crear la base de datos local PostgreSQL
Ejemplo con PostgreSQL local o contenedor Docker:
```bash
# Opción Docker rápida (solo desarrollo local)
docker run --name promiedos-nba-pg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=promiedos_nba -p 5432:5432 -d postgres:16-alpine
```

### Paso 3 — Configurar variables de entorno (`.env`)
Crear el archivo `.env` en la raíz de `Promiedos-NBA-BackEnd` (este archivo está ignorado por git):
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/promiedos_nba
PORT=3000
HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### Paso 4 — Generar y aplicar migraciones Drizzle
```bash
pnpm db:generate
pnpm db:migrate
```

### Paso 5 — Levantar el servidor de desarrollo
```bash
pnpm dev
```

### Paso 6 — Verificar que la API responde
```bash
curl http://localhost:3000/health
# Esperado: {"status":"ok"}
```

---

## 3. Levantar en Paralelo con el FrontEnd

1. Dejar corriendo `pnpm dev` en `Promiedos-NBA-BackEnd` (puerto `3000`).
2. En otra terminal, ir a `../Promiedos-NBA-FrontEnd` y ejecutar `pnpm dev` (puerto `5173`).
3. Confirmar que `CORS_ORIGIN=http://localhost:5173` coincide con la URL del FrontEnd.

---

## 4. Comandos Útiles del Día a Día

- `pnpm build` — Verifica tipos TypeScript y compila a `dist/`.
- `pnpm start` — Corre el build compilado (`dist/index.js`).
- `pnpm format` — Formatea `src/**/*.ts` con Prettier.
- `pnpm db:studio` — Abre la interfaz visual de Drizzle Studio para inspeccionar tablas.
