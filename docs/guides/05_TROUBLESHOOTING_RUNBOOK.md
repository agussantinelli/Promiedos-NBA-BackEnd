# 🛠️ Runbook de Troubleshooting — BackEnd

> **Documento:** `docs/guides/05_TROUBLESHOOTING_RUNBOOK.md`

---

## 1. Diagnóstico Rápido Post-Deploy / Local

1. Verificar salud del proceso: `curl -i <API_URL>/health` (esperado `200 {"status":"ok"}`).
2. Revisar logs estructurados Pino del contenedor/terminal filtrando por `"level":50` (`error`).
3. Confirmar variables de entorno críticas presentes (`DATABASE_URL`, `CORS_ORIGIN`, `NODE_ENV`, `PORT`).

---

## 2. Incidentes Comunes y Resolución

### A. Error de conexión a PostgreSQL (`ECONNREFUSED`, `password authentication failed`, SSL)
- **Síntoma:** Falla `pnpm db:migrate` o queries Drizzle lanzan error de conexión.
- **Causas probables:**
  1. PostgreSQL local apagado o puerto incorrecto en `DATABASE_URL`.
  2. En producción, falta `?sslmode=require` exigido por Neon/Supabase.
  3. Credenciales rotadas no actualizadas en las variables del PaaS.
- **Solución:** Verificar servicio PostgreSQL activo, probar conexión con `psql "$DATABASE_URL"` y confirmar el parámetro SSL en la URL.

### B. Error CORS desde `Promiedos-NBA-FrontEnd`
- **Síntoma:** El navegador bloquea requests con `No 'Access-Control-Allow-Origin' header` o mismatch de origen.
- **Causas probables:** `CORS_ORIGIN` en BackEnd tiene barra final (`https://app.com/`), protocolo distinto (`http` vs `https`) o dominio desactualizado.
- **Solución:** Ajustar `CORS_ORIGIN` al origen exacto (`https://app.com` o `http://localhost:5173` en local) y reiniciar el proceso BackEnd.

### C. Fallo de compilación TypeScript / imports ESM (`ERR_MODULE_NOT_FOUND`)
- **Síntoma:** `pnpm build` falla o `pnpm start` arroja error al importar archivos locales.
- **Causa probable:** Falta la extensión `.js` en imports relativos dentro de `src/` bajo `"moduleResolution": "NodeNext"`.
- **Solución:** Usar extensión `.js` en imports relativos TS (ej.: `import * as schema from './schema.js'`), ejecutar `pnpm build` y re-probar `pnpm start`.

### D. Puerto ocupado en local (`EADDRINUSE: address already in use 0.0.0.0:3000`)
- **Síntoma:** `pnpm dev` termina al arrancar.
- **Solución:** Cerrar la instancia previa en puerto `3000` o definir otro `PORT` temporalmente en `.env` (actualizando `PUBLIC_API_URL` en FrontEnd).

### E. `pnpm lint` falla en Fase 0
- **Síntoma:** `'eslint' is not recognized`.
- **Causa conocida:** El script `lint` existe en `package.json`, pero la instalación y configuración de `eslint` forma parte del cierre de Fase 0 en [`ROADMAP.md`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md) *(ubicado en `Promiedos-NBA-FrontEnd`)*.
- **Solución:** Instalar y configurar ESLint (`eslint` + `typescript-eslint`) como tarea de cierre de Fase 0.

### F. Migraciones Drizzle desincronizadas
- **Síntoma:** Error de columna o tabla inexistente tras pull o deploy.
- **Solución:** Ejecutar `pnpm db:migrate` contra la DB objetivo y validar estado del esquema en `src/db/schema.ts`. Nunca editar tablas productivas manualmente fuera de Drizzle.
