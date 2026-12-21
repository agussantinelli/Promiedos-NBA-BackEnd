---
name: test-enforcement
description: Regla que requiere un archivo de test 1:1 para cada archivo de lógica de negocio en Promiedos-NBA BackEnd.
---

# 🚔 Promiedos-NBA BackEnd — Test Enforcement (Cobertura 1:1)

Para garantizar la fiabilidad del dominio NBA, toda lógica de negocio debe tener su test correspondiente ejecutado con `bun test`.

## 📏 Reglas Obligatorias

1. **Lógica de Servicio (1:1):** Todo archivo en `src/services/` DEBE tener su test en `src/services/tests/[nombre].spec.ts`.
2. **Utilidades (1:1):** Todo archivo en `src/utils/` DEBE tener su test en `src/utils/tests/[nombre].spec.ts`.
3. **Proveedores externos:** Todo adaptador en `src/providers/` DEBE tener tests de parsing y resiliencia en `src/providers/tests/[nombre].spec.ts`.
4. **Rutas (Handlers):** Los endpoints en `src/routes/` se validan mediante tests de integración (`integration-testing`) usando `app.handle(new Request(...))` en `tests/integration/`.
5. **Creación Simultánea:** Si creás un archivo de servicio o utilidad, su `tests/[nombre].spec.ts` DEBE crearse en el mismo paso/PR.

> **Estado actual (Fase 0):** El proyecto aún no posee archivos en `src/services/` (`0` unit / `0` integration). `bun test` ya viene integrado en el runtime y se activa desde el primer servicio en **Fase 1**.
