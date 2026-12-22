---
name: readme-auto-sync
description: Reglas para mantener sincronizados README.md, MANIFEST.md, ROADMAP.md y .agent/AGENTS.md tras cualquier cambio relevante en Promiedos-NBA BackEnd.
---

# 🔄 Promiedos-NBA BackEnd — README & Docs Auto-Sync

Directrices obligatorias para evitar deriva documental entre el código real y los documentos estratégicos/operativos.

## 📏 Reglas de Sincronización

0. **Formato HTML Obligatorio en `README.md`:**
   - `README.md` **siempre se escribe en HTML puro** (`<h1>`, `<h2>`, `<h3>`, `<p>`, `<ul>`, `<table>`, `<pre><code>`, `<a href="...">`, `<hr/>`). Nunca mezclar sintaxis Markdown (`##`, `|---|`, `` ``` ``) dentro de `README.md`.

0b. **Sección Obligatoria en Documentos Técnicos (`docs/tech/`):**
   - Cada vez que se cree o actualice un documento dedicado a una tecnología específica en `docs/tech/` (ej.: `02_BUN.md`, `03_ELYSIA.md`, `04_KYSELY.md`), **debe comenzar obligatoriamente con la sección `## 1. Rol en el BackEnd`** explicando qué responsabilidades cumple en el proyecto, qué reemplaza/evita y cómo encaja con el resto de las capas.

1. **Estructura de Archivos (`README.md` y `.agent/AGENTS.md`):**
   - **CUÁNDO:** Al crear, mover o eliminar directorios o archivos clave en `src/`, `.agent/` o `docs/`.
   - **QUÉ HACER:** Actualizar el árbol real en `README.md` (`<pre><code>`) y en `.agent/AGENTS.md`.

2. **Modelo de Datos (`docs/code/02_DOMAIN_AND_PERSISTENCE.md` y `README.md`):**
   - **CUÁNDO:** Al agregar o modificar tablas/columnas en `src/db/schema.ts`.
   - **QUÉ HACER:** Actualizar la sección de entidades en `docs/code/02_DOMAIN_AND_PERSISTENCE.md` y el resumen de capas en `README.md`.

3. **Endpoints REST (`docs/code/04_API_ENDPOINTS_CATALOG.md` y `README.md`):**
   - **CUÁNDO:** Al implementar, modificar o deprecar una ruta en `src/routes/`.
   - **QUÉ HACER:** Cambiar su estado a implementado en `docs/code/04_API_ENDPOINTS_CATALOG.md` (con contrato real) y en `README.md`.

4. **Testing y Comandos (`README.md`, `docs/guides/02_TESTING.md` y `../Promiedos-NBA-FrontEnd/ROADMAP.md`):**
   - **CUÁNDO:** Al agregar scripts en `package.json` o sumar/eliminar suites de tests.
   - **QUÉ HACER:** Actualizar la tabla de comandos y los **conteos reales exactos** (Unit / Integration / E2E) en `README.md`, `docs/guides/02_TESTING.md` y en el bloque de contexto rápido de `../Promiedos-NBA-FrontEnd/ROADMAP.md`.

5. **Avance de Fases y Alcance (`../Promiedos-NBA-FrontEnd/ROADMAP.md` y `../Promiedos-NBA-FrontEnd/MANIFEST.md`):**
   - **CUÁNDO:** Al completar cualquier ítem del checklist de una fase, cerrar una fase o tomar una decisión que cambie alcance/arquitectura.
   - **QUÉ HACER:** Marcar `- [x]` en `../Promiedos-NBA-FrontEnd/ROADMAP.md` (único roadmap del proyecto para ambos repos), refrescar su bloque *Contexto Rápido para Nuevas Sesiones*, actualizar la tabla resumen del Roadmap en `README.md`, y si cambió el alcance o la arquitectura base, actualizar `../Promiedos-NBA-FrontEnd/MANIFEST.md` y registrar el ADR en `docs/code/05_DESIGN_DECISIONS.md`.
