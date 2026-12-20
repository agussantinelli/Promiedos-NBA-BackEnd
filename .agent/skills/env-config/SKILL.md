---
name: env-config
description: Regla obligatoria que prohíbe declarar URLs, puertos, credenciales o fallbacks de variables de entorno hardcodeados en código fuente de Promiedos-NBA BackEnd.
---

# 🔐 Promiedos-NBA BackEnd — Gestión Segura de Variables de Entorno

Directriz obligatoria para evitar configuración hardcodeada o fallbacks inseguros en el código fuente.

## 📏 Reglas Obligatorias

1. **Todo en `.env` (y documentado en `.env.example`):**
   - URLs de base de datos, puertos, hosts, orígenes CORS, API keys y flags deben declararse en `.env` (ignorado por Git) y reflejarse sin valores reales en `.env.example`.
2. **Prohibido Hardcodear Fallbacks de Entorno en Código:**
   - **Prohibido** escribir URLs, credenciales o valores de entorno por defecto (`'http://localhost:3000'`, `'postgresql://...'`, API keys) dentro de servicios, rutas o repositorios.
   - Si una variable obligatoria falta o está vacía, la aplicación **debe fallar explícitamente al arranque** (`loadEnv()` en `src/utils/env.ts`).
3. **Acceso Centralizado (`src/utils/env.ts`):**
   - Nunca leer `process.env` o `Bun.env` directamente desde `src/routes/`, `src/services/` o `src/repositories/`; recibir la configuración validada desde `loadEnv()`.

## ✅ Checklist de Verificación

- [ ] Ninguna URL, credencial o secreto hardcodeado en `src/`.
- [ ] Todas las variables nuevas agregadas a `.env` y `.env.example`.
- [ ] Lectura centralizada exclusivamente en `src/utils/env.ts`.
