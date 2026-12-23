---
name: production-deploy
description: Reglas y checklist obligatorio para preparar, migrar y desplegar Promiedos-NBA BackEnd con Bun en producción.
---

# 🚀 Promiedos-NBA BackEnd — Production Deploy

Directrices para desplegar cambios en producción de forma segura, reproducible y reversible.

## 📏 Reglas Obligatorias

1. **Build y Validación Previa:** Antes de desplegar, deben pasar en verde `bun run typecheck`, `bun run build`, `bun run lint` y `bun run test` (desde Fase 1).
2. **Variables de Entorno Verificadas:** Confirmar en el entorno destino `DATABASE_URL` (con TLS), `CORS_ORIGIN` (dominio exacto del FrontEnd, nunca `*`), `NODE_ENV=production` y `HOST=0.0.0.0`.
3. **Contenedor / Runtime Bun:** Usar imagen oficial `oven/bun` (o buildpack Bun) en la plataforma PaaS para ejecutar `bun run start` (`bun run dist/index.js`).
4. **Migraciones Seguras:** Aplicar migraciones con `bun run db:migrate` antes o durante la fase de release; evitar cambios destructivos (`DROP COLUMN`) sin estrategia expand-and-contract.
5. **Verificación Post-Deploy:** Confirmar respuesta `200 OK` en `GET /health` (y `/health/ready` en Fase 15), revisar logs sin errores y probar CORS desde el dominio del FrontEnd.
6. **Plan de Rollback:** Mantener siempre la imagen/commit anterior desplegable y migraciones retrocompatibles.
