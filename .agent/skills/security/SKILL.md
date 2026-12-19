---
name: security
description: Reglas de seguridad para Promiedos-NBA BackEnd: CORS estricto, headers OWASP, rate limiting, validación de entrada y gestión segura de secretos.
---

# 🔐 Promiedos-NBA BackEnd — Seguridad

Estándares de defensa en profundidad para exponer la API REST en desarrollo y producción.

## 📏 Reglas Obligatorias

1. **CORS Estricto en Producción:** En `NODE_ENV=production`, `CORS_ORIGIN` debe definirse explícitamente con los orígenes autorizados del FrontEnd. Prohibido usar `origin: '*'` en producción.
2. **Validación de Entrada:** Todo endpoint en `src/routes/` debe validar `params`, `querystring` y `body` con JSON Schema nativo de Fastify (`additionalProperties: false` en payloads de escritura).
3. **Headers OWASP & Rate Limiting (Fase 4):** Registrar `@fastify/helmet` para cabeceras HTTP seguras y `@fastify/rate-limit` para mitigar abuso y scraping agresivo.
4. **Secretos y Credenciales:**
   - Nunca commitear `.env`, claves de API externas ni `DATABASE_URL` con contraseñas reales.
   - Redactar `req.headers.authorization`, `cookie` y secretos en el logger Pino.
5. **Respuestas de Error Seguras:** Nunca filtrar stack traces, queries SQL ni detalles internos de PostgreSQL en respuestas HTTP de producción.
6. **Dependencias:** Ejecutar `pnpm audit` antes de cada release productivo y resolver vulnerabilidades `high` o `critical`.

## ✅ Checklist de Verificación

- [ ] Ningún secreto hardcodeado en `src/`.
- [ ] Todos los endpoints tienen JSON Schema de entrada.
- [ ] Errores inesperados devuelven respuesta genérica en producción sin filtrar trazas.
