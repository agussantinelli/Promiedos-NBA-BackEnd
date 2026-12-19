---
name: skill-generator
description: Herramienta para crear nuevas skills siguiendo el estándar de Promiedos-NBA BackEnd.
---

# 🛠️ Promiedos-NBA BackEnd — Skill Generator

Usá esta skill cada vez que necesites crear una nueva directriz normativa para el proyecto BackEnd.

## 📝 Instrucciones

1. **Ubicación:** `.agent/skills/<nombre-kebab-case>/SKILL.md`.
2. **Frontmatter YAML obligatorio:** Incluí `name` (igual al nombre de carpeta en `kebab-case`) y `description` (una oración clara).
3. **Alcance:** Las skills del BackEnd deben enfocarse en arquitectura Elysia, convenciones Kysely, runtime Bun y calidad de código.
4. **Registro obligatorio:** Al crear una skill, registrala inmediatamente en:
   - `.agent/skills/global-skills/SKILL.md`
   - `.agent/AGENTS.md` (tabla del catálogo numerado)
   - `README.md` (árbol de archivos si cambió)

## 📄 Plantilla Estándar

```markdown
---
name: <nombre-kebab-case>
description: <Una línea describiendo el propósito y cuándo aplicarla>.
---

# <Emoji> Promiedos-NBA BackEnd — <Título>

<Descripción breve del propósito de esta skill.>

## 📏 Reglas Obligatorias

1. **Regla 1:** ...
2. **Regla 2:** ...

## ✅ Checklist de Verificación

- [ ] ...
```
