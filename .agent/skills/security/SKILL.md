---
name: security
description: Reglas de seguridad para Promiedos-NBA BackEnd: CORS estricto, headers OWASP, rate limiting, validación de entrada y gestión segura de secretos.
---

# 🔐 Promiedos-NBA BackEnd — Seguridad

Estándares de defensa en profundidad para exponer la API REST en desarrollo y producción.

## 📏 Reglas Obligatorias

1. **CORS Estricto en Producción:** En `NODE_ENV=production`, `CORS_ORIGIN` debe definirse explícitamente con los orígenes autorizados del FrontEnd. Prohibido usar `origin: '*'` en producción.
2. **Validación de Entrada:** Todo endpoint en `src/routes/` debe validar `params`, `query` y `body` con TypeBox (`t`) nativo de Elysia (`additionalProperties: false` en payloads de escritura).
3. **Headers OWASP & Rate Limiting (Fase 14 ✅):** Agregar cabeceras HTTP seguras en hook `onAfterHandle` (o `applySecurityHeaders`) y limitar tasa de requests por IP (`createRateLimiter` devolviendo `429` + `Retry-After`) para mitigar abuso y scraping agresivo.
4. **Secretos y Credenciales:**
   - Nunca commitear `.env`, claves de API externas ni `DATABASE_URL` con contraseñas reales.
   - Redactar `authorization`, `cookie` y tokens internos en el logger estructurado.
5. **Respuestas de Error Seguras:** Nunca filtrar stack traces, queries SQL ni detalles internos de PostgreSQL en respuestas HTTP de producción.
6. **Dependencias:** Ejecutar `bun audit` antes de cada release productivo y resolver vulnerabilidades `high` o `critical`.

## ✅ Checklist de Verificación

- [ ] Ningún secreto hardcodeado en `src/`.
- [ ] Todos los endpoints tienen schema TypeBox (`t`) de entrada.
- [ ] Errores inesperados devuelven respuesta genérica en producción sin filtrar trazas.
