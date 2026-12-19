---
name: test-enforcement
description: Regla que requiere un archivo de test 1:1 para cada archivo de lógica de negocio en Promiedos-NBA BackEnd.
---

# 🚔 Promiedos-NBA BackEnd — Test Enforcement (Cobertura 1:1)

Para garantizar la fiabilidad del dominio NBA, toda lógica de negocio debe tener su test correspondiente.

## 📏 Reglas Obligatorias

1. **Lógica de Servicio (1:1):** Todo archivo en `src/services/` DEBE tener su archivo hermano `[nombre].spec.ts` en el mismo directorio.
2. **Utilidades (1:1):** Todo archivo en `src/utils/` DEBE tener su `[nombre].spec.ts` correspondiente.
3. **Integraciones:** Todo adaptador en `src/integrations/` DEBE tener tests de parsing y resiliencia (`.spec.ts`).
4. **Rutas (Handlers):** Los endpoints en `src/routes/` se validan mediante tests de integración (`integration-testing`) usando `fastify.inject()`.
5. **Creación Simultánea:** Si creás un archivo de servicio o utilidad, su `.spec.ts` DEBE crearse en el mismo paso/PR.

> **Estado actual (Fase 0):** El proyecto aún no posee archivos en `src/services/` ni runner Vitest configurado (`0` unit / `0` integration). Vitest se instala como primer hito técnico de la **Fase 1**; a partir de ese momento esta regla bloquea cualquier merge sin cobertura 1:1.
