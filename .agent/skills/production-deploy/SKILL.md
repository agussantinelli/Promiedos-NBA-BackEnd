---
name: production-deploy
description: Reglas y checklist obligatorio para preparar, migrar y desplegar Promiedos-NBA BackEnd en producción.
---

# 🚀 Promiedos-NBA BackEnd — Production Deploy

Directrices para desplegar cambios en producción de forma segura, reproducible y reversible.

## 📏 Reglas Obligatorias

1. **Build y Validación Previa:** Antes de desplegar, deben pasar en verde `pnpm build`, `pnpm lint`, `pnpm test` (desde Fase 1) y `pnpm audit --prod`.
2. **Variables de Entorno Verificadas:** Confirmar en el entorno destino `DATABASE_URL` (con TLS), `CORS_ORIGIN` (dominio exacto del FrontEnd, nunca `*`), `NODE_ENV=production` y `HOST=0.0.0.0`.
3. **Migraciones Seguras:** Aplicar migraciones con `pnpm db:migrate` antes o durante la fase de release; evitar cambios destructivos (`DROP COLUMN`) sin estrategia expand-and-contract.
4. **Verificación Post-Deploy:** Confirmar respuesta `200 OK` en `GET /health` (y `/health/ready` en Fase 4), revisar logs Pino de arranque sin errores y probar un endpoint de lectura desde el dominio del FrontEnd (verificando headers CORS).
5. **Plan de Rollback:** Mantener siempre la imagen/commit anterior desplegable y migraciones retrocompatibles para poder revertir en minutos.

## ✅ Checklist de Verificación

- [ ] `pnpm build` exitoso sin errores ni warnings TypeScript.
- [ ] `CORS_ORIGIN` configurado al dominio real del FrontEnd.
- [ ] Migraciones aplicadas y `GET /health` respondiendo `200 OK`.
