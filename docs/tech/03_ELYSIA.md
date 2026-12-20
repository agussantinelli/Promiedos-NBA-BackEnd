# 🦊 Elysia Framework — Promiedos NBA BackEnd

> **Documento:** `docs/tech/03_ELYSIA.md` · **Versión:** `elysia ^1.4.33` + `@elysiajs/cors ^1.4.3` · **Skill:** [`.agent/skills/elysia/SKILL.md`](../../.agent/skills/elysia/SKILL.md)

---

## 1. Rol en el BackEnd

En `Promiedos-NBA-BackEnd`, **Elysia** cumple el rol de **capa HTTP (Routing, Validación y Contratos)** sobre Bun, ocupando el lugar que tradicionalmente cumplen **Express** o **Fastify** en Node.js:
1. **Enrutamiento modular por dominio:** Agrupa endpoints (`/api/games`, `/api/teams`, `/api/players`, `/api/stats`, `/api/history`) como plugins desacoplados.
2. **Validación e inferencia unificada con TypeBox (`t`):** Valida `params`, `query`, `body` y `response` en runtime mientras infiere automáticamente los tipos TypeScript sin duplicar interfaces.
3. **Frontera limpia de capas:** Solo recibe requests, valida contratos, invoca `src/services/` y serializa respuestas JSON (sin lógica de negocio ni queries SQL).
4. **Testing HTTP nativo:** Permite probar rutas reales con Web Standard `app.handle(new Request(...))` sin abrir puertos de red ni instalar `supertest`.

### ¿En qué reemplaza y mejora a Express?

| Aspecto | Express (Node.js clásico) | Elysia (Bun moderno) |
|---|---|---|
| **Runtime base** | `node:http` (`req` / `res` con callbacks) | **`Bun.serve`** nativo + Web Standards (`Request` / `Response`) |
| **Validación y tipos** | Sin validación ni tipado fuerte integrado (requiere `zod`/`joi` + tipos manuales) | **TypeBox (`t`) integrado** con inferencia automática de tipos TS |
| **Retorno de handlers** | `res.status(200).json(data)` + manejo manual de errores async | **Retorno directo** (`() => data`) con `async/await` nativo |
| **Testing de rutas** | Requiere levantar servidor o usar `supertest` | **`app.handle(new Request(...))`** directo en memoria |

---

## 2. Regla Crítica: Method Chaining Continuo

El sistema de tipos de Elysia es dinámico: **cada llamada (`.use()`, `.get()`, `.post()`, `.onError()`) retorna un nuevo tipo TypeScript enriquecido**.
- **✅ Correcto:** Encadenar métodos de forma fluida sobre `new Elysia(...)`.
- **❌ Anti-patrón:** Guardar `const app = new Elysia(); app.get(...);` en líneas separadas sin reasignar/encadenar rompe la inferencia de `params`, `query`, `store` y del tipo `App`.

---

## 3. Arquitectura Modular por Plugins (`src/routes/`)

Cada dominio NBA se define como plugin con prefijo explícito y se compone en `createApp()` (`src/app.ts` desde Fase 2):

```typescript
import { Elysia, t } from 'elysia';

export const gamesRoutes = new Elysia({ prefix: '/api/games' })
  .get('/today', async () => getTodayGames())
  .get(
    '/:id',
    async ({ params, status }) => {
      const game = await getGameById(params.id);
      return game ?? status(404, { error: 'Game not found' });
    },
    {
      params: t.Object({
        id: t.Numeric({ minimum: 1 }),
      }),
    },
  );
```

### Reglas de Frontera
- `src/routes/` solo valida entrada/salida y delega a `src/services/`.
- Prohibido importar `db` (Kysely) dentro de rutas; prohibido pasar el `Context` de Elysia hacia `src/services/`.

---

## 4. TypeBox (`t`), `.model()` y Compilación AoT

Elysia compila los schemas TypeBox **Ahead-of-Time (AoT)** al arranque del servidor, no en cada request:
- **Modelos reutilizables (`.model()`):** Registrar DTOs compartidos y extraer tipos estáticos con `typeof model.models.<nombre>.static` para pasarlos a `src/services/` sin duplicar interfaces.
- **Coerción automática (`t.Numeric()`):** Convierte parámetros de URL o query strings numéricos (`/api/games/42?limit=20`) a `number` validado.
- **OpenAPI futuro:** Al declarar schemas `params`, `query` y `response`, se puede habilitar `@elysiajs/openapi` sin esfuerzo extra.

---

## 5. Lifecycle Hooks y Manejo de Errores

| Hook Elysia | Uso en Promiedos NBA | Fase |
|---|---|---|
| `.use(cors(...))` | Lista blanca de orígenes desde `CORS_ORIGIN` (`src/index.ts`). | Fase 0 ✅ |
| `.onError(...)` | Mapeo centralizado de errores de dominio (`400`, `404`, `422`, `500`) y reporte a Sentry. | Fase 2 / 8 |
| `.onAfterHandle(...)` | Inyección de cabeceras OWASP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`). | Fase 8 |

---

## 6. Testing HTTP sin Puertos (`app.handle`)

Al implementar `createApp()` en `src/app.ts` (Fase 2), Elysia permite testear rutas completas usando Web Standard `Request`/`Response`:
```typescript
const response = await app.handle(new Request('http://localhost/health'));
expect(response.status).toBe(200);
```

---

## 7. Integración Opcional con FrontEnd (Eden Treaty)

Exportar `export type App = typeof app` habilita consumir endpoints con `@elysiajs/eden` (autocompletado end-to-end sin codegen). En nuestra arquitectura bi-repositorio, el FrontEnd SvelteKit consume JSON vía `fetch` en `src/lib/services/` para mantener ambos repos desacoplados, pudiendo evaluarse Eden si se publica el tipo `App` en el futuro.
