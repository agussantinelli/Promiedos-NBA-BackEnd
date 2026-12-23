<h1 align="center">🏀 Promiedos NBA – BackEnd</h1>

<p align="center">
  <img src="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/src/lib/assets/logo-escudo-completo.png" alt="Promiedos NBA Logo" width="250" height="250">
</p>

<div align="center">
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/💻%20Repo%20Frontend-SvelteKit%202%20%7C%20Svelte%205-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="Repo Frontend"/>
  </a>
  <a href="https://github.com/agussantinelli/Promiedos-NBA-BackEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/⚙️%20Repo%20Backend-Bun%20%7C%20Elysia%20%7C%20PostgreSQL-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Repo Backend"/>
  </a>
  <a href="https://github.com/agussantinelli" target="_blank">
    <img src="https://img.shields.io/badge/👤%20Autor-Agustín%20Santinelli-181717?style=for-the-badge&logo=github&logoColor=white" alt="Autor"/>
  </a>
</div>

<div align="center">
  <img src="https://img.shields.io/badge/Bun-1.5.0-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun"/>
  <img src="https://img.shields.io/badge/Elysia-1.4.33-6366F1?style=for-the-badge" alt="Elysia"/>
  <img src="https://img.shields.io/badge/TypeBox-Validation-4F46E5?style=for-the-badge" alt="TypeBox"/>
  <img src="https://img.shields.io/badge/@elysiajs/cors-1.4.3-6366F1?style=for-the-badge" alt="Elysia CORS"/>
  <img src="https://img.shields.io/badge/Kysely-0.29.10-000000?style=for-the-badge" alt="Kysely"/>
  <img src="https://img.shields.io/badge/PostgreSQL-postgres--js%203.4.11-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Bun%20Test-Unit%20%26%20Integration-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun Test"/>
  <img src="https://img.shields.io/badge/ESLint-10.17.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"/>
  <img src="https://img.shields.io/badge/Prettier-3.10.3-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier"/>
  <img src="https://img.shields.io/badge/ESPN%20API%20%26%20RSS-Live%20Sync-CC0000?style=for-the-badge" alt="ESPN API & RSS"/>
</div>

<div align="center">
  <a href="https://drive.google.com/drive/folders/1EUGlDWBfIjM2IB9C-M7n3oqcy_gZE8f-" target="_blank">
    <img src="https://img.shields.io/badge/📂%20Documentación%20del%20Proyecto-Google%20Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Google Drive Docs"/>
  </a>
  <img src="https://img.shields.io/badge/Copyright-All_Rights_Reserved-red?style=for-the-badge&logo=copyright&logoColor=white" alt="License"/>
</div>

<hr/>

<blockquote>
  <p>
    <strong>📌 Documentos Estratégicos del Ecosistema:</strong> Tanto la visión y alcance del proyecto
    (<a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/MANIFEST.md" target="_blank"><strong><code>MANIFEST.md</code></strong></a>)
    como el plan maestro unificado
    (<a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md" target="_blank"><strong><code>ROADMAP.md</code></strong></a>)
    se ubican exclusivamente en <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd" target="_blank"><code>Promiedos-NBA-FrontEnd</code></a>
    <em>(local: <code>../Promiedos-NBA-FrontEnd/</code>)</em> e involucran ambos repositorios.
  </p>
</blockquote>

<hr/>

<h2>🎯 Objetivo, Propuesta de Valor y Etapas</h2>

<p>
  El <strong>BackEnd de Promiedos NBA</strong> provee una <strong>API REST de alto rendimiento</strong> construida con
  <strong>Bun</strong>, <strong>Elysia</strong>, <strong>Kysely</strong> y <strong>PostgreSQL</strong> sobre TypeScript strict.
</p>

<h3>Propuesta de Valor</h3>
<ul>
  <li><strong>Fuente única de verdad en español</strong> para resultados en vivo, boxscores, clasificaciones, estadísticas avanzadas (<code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>BPG</code>, <code>SPG</code>, <code>Stocks</code>, eficiencia) y memoria histórica de la NBA (campeonatos, finales, MVP, All-Star, Hall of Fame).</li>
  <li><strong>Arquitectura liviana por capas</strong> (<code>routes → services → db</code>) con validación e inferencia de tipos mediante TypeBox (<code>t</code>).</li>
  <li><strong>Diseño multi-liga preparado para escalar</strong> hacia JJOO, EuroLeague, EuroBasket, Liga ACB, Liga Nacional Argentina y G League.</li>
</ul>

<h3>Resumen de Etapas</h3>
<table>
  <thead>
    <tr>
      <th align="left">Fase</th>
      <th align="left">Enfoque</th>
      <th align="left">Estado</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fase 0</strong></td>
      <td>Fundación, scaffold Bun + Elysia + Kysely, documentación y gobierno <code>.agent/</code></td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 1</strong></td>
      <td>Base de datos PostgreSQL, migraciones Kysely (<code>001</code> + <code>002</code>) y <code>seed.ts</code> NBA</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 2</strong></td>
      <td>Core NBA (<code>teams</code>, <code>games</code>, <code>players</code>, <code>standings</code>), repositorios y <code>bun test</code></td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 3</strong></td>
      <td>FrontEnd Layout WCAG 2.1, <code>src/lib/api/client.ts</code>, Vitest y vistas core (<code>/</code>, <code>/standings</code>, <code>/teams</code>, <code>/games/[id]</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 4</strong></td>
      <td>Estadísticas avanzadas (<code>Stocks</code>), boxscores completos y transmisiones oficiales</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo NBA/ABA (relocalizaciones, escudos, quintetos campeones, FMVP y series)</td>
      <td>🟡 Seed ✅</td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (fusión NBA–ABA, Atenas 2004, Shai×PG/Kawhi, veto CP3, Kobe, Magic)</td>
      <td>🟡 Seed ✅</td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores, <strong>MVP Tracker</strong> y mapa de estadios</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos Históricos icónicos y Mejor Jugador + Top 3 leyendas por franquicia (<code>/api/history/iconic-squads</code>, <code>/legends</code>)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Secciones exclusivas de <strong>Mundial de Básquet FIBA</strong> y <strong>JJOO</strong> (<code>/api/tournaments/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Hardening, observabilidad, PostgreSQL TLS y deploy productivo</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Expansión multi-liga y <strong>Eliminatorias Sudamericanas</strong> / ventanas FIBA (EuroLeague, ACB, LNB, G League)</td>
      <td>⬜ Pendiente</td>
    </tr>
  </tbody>
</table>

<p>
  👉 Ver detalle completo en <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/MANIFEST.md" target="_blank"><strong><code>Promiedos-NBA-FrontEnd/MANIFEST.md</code></strong></a> y checklist ejecutable de ambos repos en
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md" target="_blank"><strong><code>Promiedos-NBA-FrontEnd/ROADMAP.md</code></strong></a>.
</p>

<hr/>

<h2>📡 Funcionalidades Principales y Superficie de API</h2>

<h3>Estado Actual (Fase 2 — Implementado)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Método</th>
      <th align="left">Ruta</th>
      <th align="left">Estado</th>
      <th align="left">Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>GET</code></td>
      <td><code>/health</code></td>
      <td>✅ Implementado</td>
      <td>Health check básico del servidor (<code>{ "status": "ok" }</code>).</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/teams</code> · <code>/api/teams/:id</code></td>
      <td>✅ Implementado</td>
      <td>Listado filtrable (<code>conference</code>, <code>division</code>) y detalle de franquicia.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/games/today</code> · <code>/by-date</code> · <code>/:id</code></td>
      <td>✅ Implementado</td>
      <td>Partidos del día (<code>America/New_York</code>), por fecha y detalle.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/players</code> · <code>/api/players/:id</code></td>
      <td>✅ Implementado</td>
      <td>Listado paginado/buscable y detalle de jugador.</td>
    </tr>
  </tbody>
</table>

<h3>Superficie de API Planificada (Fases 1–3)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Dominio</th>
      <th align="left">Rutas Previstas</th>
      <th align="left">Fase</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Partidos y Resultados</strong></td>
      <td><code>GET /api/games/today</code>, <code>GET /api/games/live</code>, <code>GET /api/games/by-date?date=YYYY-MM-DD</code>, <code>GET /api/games/:id</code></td>
      <td>Fase 1 / 3</td>
    </tr>
    <tr>
      <td><strong>Equipos (Franquicias)</strong></td>
      <td><code>GET /api/teams</code>, <code>GET /api/teams/:id</code>, <code>GET /api/teams/:id/stats</code></td>
      <td>Fase 1 / 2</td>
    </tr>
    <tr>
      <td><strong>Jugadores y Estadísticas</strong></td>
      <td><code>GET /api/players</code>, <code>GET /api/players/:id</code>, <code>GET /api/players/:id/stats</code>, <code>GET /api/stats/leaders?metric=ppg</code></td>
      <td>Fase 1 / 2</td>
    </tr>
    <tr>
      <td><strong>Historia y Logros</strong></td>
      <td><code>GET /api/history/mvps</code>, <code>GET /api/history/champions</code>, <code>GET /api/history/hall-of-fame</code>, <code>GET /api/history/all-star</code></td>
      <td>Fase 2</td>
    </tr>
  </tbody>
</table>

<p>👉 Contratos completos y códigos HTTP en <a href="./docs/code/04_API_ENDPOINTS.md"><strong><code>docs/code/04_API_ENDPOINTS.md</code></strong></a>.</p>

<hr/>

<h2>🧱 Stack Técnico y Capas del Sistema</h2>

<h3>Tecnologías y Versiones Exactas (<code>package.json</code>)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Capa</th>
      <th align="left">Tecnología</th>
      <th align="left">Versión</th>
      <th align="left">Propósito</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Runtime &amp; Tooling</strong></td>
      <td><code>bun</code> / <code>@types/bun</code></td>
      <td><code>1.5.0</code> / <code>^1.5.0</code></td>
      <td>Runtime JS/TS nativo, gestor de paquetes, bundler y test runner (<code>bun test</code>).</td>
    </tr>
    <tr>
      <td><strong>Framework HTTP</strong></td>
      <td><code>elysia</code></td>
      <td><code>^1.4.33</code></td>
      <td>API REST sobre Bun con validación TypeBox (<code>t</code>) e inferencia automática de tipos.</td>
    </tr>
    <tr>
      <td><strong>CORS</strong></td>
      <td><code>@elysiajs/cors</code></td>
      <td><code>^1.4.3</code></td>
      <td>Control de orígenes permitidos para el FrontEnd SvelteKit.</td>
    </tr>
    <tr>
      <td><strong>Query Builder &amp; Migraciones</strong></td>
      <td><code>kysely</code> / <code>kysely-postgres-js</code></td>
      <td><code>^0.29.10</code> / <code>^5.1.0</code></td>
      <td>SQL type-safe con <code>CamelCasePlugin</code>, dialecto <code>postgres-js</code> y <code>Migrator</code> integrado.</td>
    </tr>
    <tr>
      <td><strong>Driver PostgreSQL</strong></td>
      <td><code>postgres</code> (<code>postgres-js</code>)</td>
      <td><code>^3.4.11</code></td>
      <td>Cliente PostgreSQL moderno y asíncrono.</td>
    </tr>
    <tr>
      <td><strong>Lenguaje</strong></td>
      <td><code>typescript</code></td>
      <td><code>^5.9.3</code></td>
      <td>Chequeo estático estricto (<code>tsc --noEmit</code>).</td>
    </tr>
    <tr>
      <td><strong>Formateo</strong></td>
      <td><code>prettier</code></td>
      <td><code>^3.10.3</code></td>
      <td>Formato consistente del código fuente.</td>
    </tr>
  </tbody>
</table>

<h3>Capas del Sistema</h3>
<ol>
  <li><strong>HTTP Layer (<code>src/routes/</code> + <code>src/app.ts</code>):</strong> Plugins Elysia por dominio (<code>teams</code>, <code>games</code>, <code>players</code>, <code>standings</code>), validación con TypeBox (<code>t</code>) y respuestas HTTP.</li>
  <li><strong>Service Layer (<code>src/services/</code>):</strong> Reglas de dominio NBA, desacopladas de Kysely y del <code>Context</code> HTTP.</li>
  <li><strong>Repository Layer (<code>src/repositories/</code>):</strong> Queries Kysely type-safe y mapeo a DTOs (<code>src/types/</code>).</li>
  <li><strong>Data Layer (<code>src/db/</code>):</strong> Cliente Kysely + <code>PostgresJSDialect</code> + <code>CamelCasePlugin</code> (<code>src/db/index.ts</code>), tipos <code>Database</code> (<code>src/db/schema.ts</code>) y migraciones versionadas (<code>src/db/migrations/</code>).</li>
</ol>

<p>
  👉 Profundizar en <a href="./docs/code/01_ARCHITECTURE.md"><strong><code>docs/code/01_ARCHITECTURE.md</code></strong></a> y
  <a href="./docs/tech/01_BACKEND_STACK.md"><strong><code>docs/tech/01_BACKEND_STACK.md</code></strong></a>.
</p>

<hr/>

<h2>🔌 Ingesta Externa, Proveedores y Caché TTL</h2>
<p>
  El consumo de datos reales de la NBA se abstrae detrás del contrato <code>NbaDataProvider</code> para desacoplar la API interna de las fuentes externas.
</p>
<ul>
  <li><strong>Proveedores activos (<code>src/providers/</code>):</strong> Adaptadores para ESPN Scoreboard/Boxscore/Roster, CDN NBA y feeds RSS de noticias.</li>
  <li><strong>Cliente HTTP resiliente (<code>http-client.ts</code>):</strong> Manejo centralizado de timeouts, reintentos y parseo validado con TypeBox antes de persistir o cachear.</li>
  <li><strong>Caché LRU + TTL (<code>cache-store.ts</code>):</strong> Reduce latencia y protege contra rate limits externos; <code>live-sync-service.ts</code> invalida y sincroniza partidos, standings y rosters bajo demanda.</li>
</ul>

<hr/>

<h2>🧮 Lógica de Dominio NBA y Cómputo Estadístico</h2>
<p>
  Las reglas de negocio viven en funciones puras y servicios desacoplados tanto del transporte HTTP como del query builder SQL.
</p>
<ul>
  <li><strong>Métricas individuales y avanzadas (<code>stats-math.ts</code>):</strong> Cálculo de <code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>SPG</code>, <code>BPG</code>, <code>Stocks</code> (robos + tapones), <code>TC%</code>, <code>3P%</code> y <code>TL%</code>.</li>
  <li><strong>Eficiencia colectiva:</strong> Cómputo y persistencia de <code>ORtg</code>, <code>DRtg</code>, <code>Net Rtg</code> y <code>Pace</code> por franquicia en <code>team_season_stats</code>.</li>
  <li><strong>Rankings y récords históricos:</strong> Regla mínima del <code>70%</code> de partidos jugados en <code>/api/stats/leaders</code> y cálculo de récords de equipo al momento exacto de partidos pasados.</li>
</ul>

<hr/>

<h2>🗄️ Persistencia PostgreSQL, Migraciones y Seeding</h2>
<p>
  Toda la persistencia opera sobre PostgreSQL con <strong>Kysely</strong>, <code>CamelCasePlugin</code> y migraciones versionadas de forma estricta.
</p>
<ul>
  <li><strong>Esquema y migraciones (<code>001</code>–<code>011</code>):</strong> Cubren franquicias, temporadas, <code>player_team_tenures</code>, boxscores, broadcasters, premios, campeonatos NBA/ABA, HOF, crónicas, relocalizaciones, escudos, dorsales retirados y rivalidades.</li>
  <li><strong>Seeding idempotente:</strong> <code>db:seed</code> inicializa la liga, temporada activa y 30 franquicias; <code>db:seed-history</code> carga todo el archivo histórico modularizado en <code>src/db/history/</code>.</li>
  <li><strong>Consultas eficientes:</strong> Uso de transacciones explícitas, índices compuestos y agregaciones tipadas sin exponer entidades SQL crudas en las rutas.</li>
</ul>

<hr/>

<h2>🛡️ Validación TypeBox, Seguridad y Observabilidad</h2>
<p>
  Cada endpoint valida entradas y salidas en tiempo de ejecución y mantiene trazabilidad homogénea ante errores.
</p>
<ul>
  <li><strong>Validación nativa Elysia:</strong> Contratos TypeBox (<code>t</code>) en parámetros, queries y cuerpos de respuesta.</li>
  <li><strong>Gestión de errores (<code>errors.ts</code>):</strong> Jerarquía <code>AppError</code> (<code>400</code>, <code>404</code>, <code>500</code>) serializada de forma consistente sin filtrar stack traces en producción.</li>
  <li><strong>Configuración y logging:</strong> Validación estricta de variables de entorno en <code>env.ts</code> (sin valores hardcodeados ni wildcard CORS en producción) y logs estructurados en <code>logger.ts</code>.</li>
</ul>

<hr/>

<h2>🧪 Estrategia de Testing</h2>

<blockquote>
  <p><strong>Estado real actual (Fase 3 completada):</strong> <code>bun test</code> con cobertura 1:1 en repositorios, servicios y utilidades + suite de integración HTTP con <code>app.handle(new Request(...))</code> contra PostgreSQL.</p>
</blockquote>

<table>
  <thead>
    <tr>
      <th align="left">Nivel</th>
      <th align="left">Conteo Real Actual</th>
      <th align="left">Estrategia / Herramienta Objetivo</th>
      <th align="left">Regla de Cobertura</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Unit Tests</strong></td>
      <td><code>11</code> archivos / <code>50</code> tests</td>
      <td><code>bun test</code> (en subcarpetas <code>tests/</code>)</td>
      <td><strong>Obligatorio 1:1</strong> para <code>src/repositories/</code>, <code>src/services/</code> y <code>src/utils/</code> (<code>test-enforcement</code>, <code>test-structure</code>).</td>
    </tr>
    <tr>
      <td><strong>Integration Tests</strong></td>
      <td><code>4</code> archivos / <code>16</code> tests</td>
      <td><code>bun test</code> + <code>app.handle(new Request(...))</code> + PostgreSQL</td>
      <td>Flujos HTTP completos, validación TypeBox y queries reales Kysely.</td>
    </tr>
    <tr>
      <td><strong>E2E Tests</strong></td>
      <td><code>0</code> (residen en FrontEnd)</td>
      <td>Playwright (ejecutado desde <code>Promiedos-NBA-FrontEnd</code> contra esta API)</td>
      <td>Flujos completos usuario → UI → API → DB.</td>
    </tr>
  </tbody>
</table>

<h3>Comandos de Verificación y Calidad</h3>
<pre><code># Chequeo de tipos TypeScript estricto
bun run typecheck
# Bundle productivo para Bun
bun run build
# Formateo con Prettier
bun run format
# Linting (script definido; requiere instalar ESLint en cierre de Fase 0)
bun run lint
# Tests integrados con Bun (se poblarán desde Fase 1)
bun test
</code></pre>

<p>👉 Ver guía completa en <a href="./docs/guides/02_TESTING.md"><strong><code>docs/guides/02_TESTING.md</code></strong></a>.</p>

<hr/>

<h2>📁 Estructura Real del Proyecto</h2>

<pre><code>Promiedos-NBA-BackEnd/
├── .agent/
│   ├── AGENTS.md                           # Guía operativa maestra para agentes IA y devs
│   └── skills/                             # 20 skills normativas atómicas
├── .github/workflows/ci.yml                # CI base (typecheck, lint, test, build)
├── docs/
│   ├── code/                               # Arquitectura, dominio/DB, seguridad, API y ADRs
│   ├── tech/                               # Stack, Bun, Elysia, Kysely, ingesta/caché y cloud
│   └── guides/                             # Setup, testing, convenciones, deploy y runbook
├── src/
│   ├── db/                                 # Conexión Kysely lazy, migraciones, schema y seed
│   ├── providers/                          # Proveedores externos NBA, RSS, HTTP client y caché
│   ├── repositories/                       # Queries Kysely y mapeo a DTO (+ tests/)
│   ├── routes/                             # Plugins Elysia por dominio (/api/*)
│   ├── services/                           # Lógica de dominio desacoplada (+ tests/)
│   ├── types/                              # DTOs y contratos por dominio
│   ├── utils/                              # Env, errores y fechas NBA (+ tests/)
│   ├── app.ts                              # Factory createApp() testeable con app.handle
│   └── index.ts                            # Entrypoint Bun + Elysia + graceful shutdown
├── tests/integration/                      # Tests HTTP E2E de endpoints contra PostgreSQL
├── .env.example                            # Plantilla versionada de variables de entorno
├── bun.lock
├── package.json
└── tsconfig.json
</code></pre>

<hr/>

<h2>📚 Índice de Documentación y Gobierno IA</h2>

<h3>Documentos Estratégicos</h3>
<ul>
  <li><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/MANIFEST.md" target="_blank"><strong><code>MANIFEST.md</code></strong></a> <em>(ubicado en <code>Promiedos-NBA-FrontEnd</code>)</em> — Visión, problema, propuesta de valor, alcance (In/Out of Scope) y Definition of Done (para ambos repos).</li>
  <li><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md" target="_blank"><strong><code>ROADMAP.md</code></strong></a> <em>(ubicado en <code>Promiedos-NBA-FrontEnd</code>)</em> — Plan maestro ejecutable por fases para ambos repos y contexto rápido para nuevas sesiones.</li>
</ul>

<h3>Documentación para Agentes IA (<code>.agent/</code>)</h3>
<ul>
  <li><a href="./.agent/AGENTS.md"><strong><code>.agent/AGENTS.md</code></strong></a> — Guía operativa maestra, reglas arquitectónicas y catálogo numerado de skills.</li>
  <li><a href="./.agent/skills/global-skills/SKILL.md"><strong><code>.agent/skills/global-skills/SKILL.md</code></strong></a> — Índice central de las 20 skills normativas del BackEnd.</li>
</ul>

<h3>Documentación Técnica Profunda (<code>docs/</code>)</h3>
<ul>
  <li>
    <strong>Código y Arquitectura (<a href="./docs/code/"><code>docs/code/</code></a>):</strong>
    <a href="./docs/code/01_ARCHITECTURE.md"><code>01_ARCHITECTURE.md</code></a> ·
    <a href="./docs/code/02_DOMAIN_AND_PERSISTENCE.md"><code>02_DOMAIN_AND_PERSISTENCE.md</code></a> ·
    <a href="./docs/code/03_SECURITY.md"><code>03_SECURITY.md</code></a> ·
    <a href="./docs/code/04_API_ENDPOINTS_CATALOG.md"><code>04_API_ENDPOINTS_CATALOG.md</code></a> ·
    <a href="./docs/code/05_DESIGN_DECISIONS.md"><code>05_DESIGN_DECISIONS.md</code></a> ·
    <a href="./docs/code/06_DATABASE_AND_PERSISTENCE_GUIDE.md"><code>06_DATABASE_AND_PERSISTENCE_GUIDE.md</code></a> ·
    <a href="./docs/code/07_HISTORICAL_DATA_ORGANIZATION.md"><code>07_HISTORICAL_DATA_ORGANIZATION.md</code></a>
  </li>
  <li>
    <strong>Tecnologías e Integraciones (<a href="./docs/tech/"><code>docs/tech/</code></a>):</strong>
    <a href="./docs/tech/01_BACKEND_STACK.md"><code>01_BACKEND_STACK.md</code></a> ·
    <a href="./docs/tech/02_BUN.md"><code>02_BUN.md</code></a> ·
    <a href="./docs/tech/03_ELYSIA.md"><code>03_ELYSIA.md</code></a> ·
    <a href="./docs/tech/04_KYSELY.md"><code>04_KYSELY.md</code></a> ·
    <a href="./docs/tech/05_DATA_INGESTION_AND_CACHE.md"><code>05_DATA_INGESTION_AND_CACHE.md</code></a> ·
    <a href="./docs/tech/06_OBSERVABILITY_AND_CLOUD.md"><code>06_OBSERVABILITY_AND_CLOUD.md</code></a> ·
    <a href="./docs/tech/07_API_PROVIDERS.md"><code>07_API_PROVIDERS.md</code></a>
  </li>
  <li>
    <strong>Guías Prácticas y Operación (<a href="./docs/guides/"><code>docs/guides/</code></a>):</strong>
    <a href="./docs/guides/01_GETTING_STARTED.md"><code>01_GETTING_STARTED.md</code></a> ·
    <a href="./docs/guides/02_TESTING.md"><code>02_TESTING.md</code></a> ·
    <a href="./docs/guides/03_CONVENTIONS.md"><code>03_CONVENTIONS.md</code></a> ·
    <a href="./docs/guides/04_PRODUCTION_DEPLOY.md"><code>04_PRODUCTION_DEPLOY.md</code></a> ·
    <a href="./docs/guides/05_TROUBLESHOOTING_RUNBOOK.md"><code>05_TROUBLESHOOTING_RUNBOOK.md</code></a>
  </li>
</ul>

<hr/>

<h2>🗺️ Resumen de Roadmap</h2>

<p>
  Plan maestro unificado (BackEnd + FrontEnd) alojado en
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md" target="_blank"><strong><code>Promiedos-NBA-FrontEnd/ROADMAP.md</code></strong></a>:
</p>

<table>
  <thead>
    <tr>
      <th align="left">Fase</th>
      <th align="left">Objetivo</th>
      <th align="left">Estado</th>
      <th align="left">Referencia</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fase 0</strong></td>
      <td>Fundación, stack y gobierno técnico</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-0--fundación-stack-y-gobierno-técnico" target="_blank">Ver Fase 0</a></td>
    </tr>
    <tr>
      <td><strong>Fase 1</strong></td>
      <td>Base de datos PostgreSQL, migraciones Kysely y seeds NBA</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-1--base-de-datos-migraciones-y-seeds-nba" target="_blank">Ver Fase 1</a></td>
    </tr>
    <tr>
      <td><strong>Fase 2</strong></td>
      <td>BackEnd Core API (<code>teams</code>, <code>games</code>, <code>players</code>) + <code>bun test</code></td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-2--backend-core-api--testing-bun-test" target="_blank">Ver Fase 2</a></td>
    </tr>
    <tr>
      <td><strong>Fase 3</strong></td>
      <td>FrontEnd Layout WCAG 2.1, <code>src/lib/api/client.ts</code>, Vitest 1:1 y vistas core (<code>/</code>, <code>/standings</code>, <code>/teams</code>, <code>/games/[id]</code>)</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-3--frontend-layout-diseño-base-y-vistas-core" target="_blank">Ver Fase 3</a></td>
    </tr>
    <tr>
      <td><strong>Fase 4</strong></td>
      <td>Investigación de APIs en tiempo real, contrato <code>NbaDataProvider</code> y migración FE a <strong>Eden Treaty</strong></td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-4--investigación-de-apis-en-tiempo-real-y-migración-a-eden-treaty" target="_blank">Ver Fase 4</a></td>
    </tr>
    <tr>
      <td><strong>Fase 5</strong></td>
      <td>Datos reales en vivo (cero hardcodeo), standings dinámicos, seeding completo y caché TTL</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-5--datos-reales-en-vivo-standings-dinámicos-y-seeding-completo" target="_blank">Ver Fase 5</a></td>
    </tr>
    <tr>
      <td><strong>Fase 6</strong></td>
      <td>Boxscores, jugadores, estadísticas avanzadas (<code>Stocks</code>) y transmisiones oficiales</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-6--boxscores-jugadores-estadísticas-avanzadas-y-transmisiones" target="_blank">Ver Fase 6</a></td>
    </tr>
    <tr>
      <td><strong>Fase 7</strong></td>
      <td>Tiempo real en FrontEnd (<code>live-polling.ts</code>, <code>aria-live</code>), portal <code>/news</code>, skeletons y <code>Navbar</code> de 4 pestañas</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-7--tiempo-real-en-frontend-portal-de-noticias-y-resiliencia-ui" target="_blank">Ver Fase 7</a></td>
    </tr>
    <tr>
      <td><strong>Fase 8</strong></td>
      <td>Archivo histórico (NBA/ABA, Palmarés, HoF, Dato del día) e historia del club (<code>009</code>–<code>010</code> + API BE ✅)</td>
      <td>🟡 8.1 BE ✅ / 8.2 FE ⬜</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-8--archivo-histórico-palmarés-y-hall-of-fame" target="_blank">Ver Fase 8</a></td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo (relocalizaciones, escudos, quintetos, FMVP, series, dorsales retirados)</td>
      <td>🟡 Seed ✅</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-9--seeding-histórico-masivo-y-recapitulación-integral-nbaaba" target="_blank">Ver Fase 9</a></td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (<code>/history/stories</code>)</td>
      <td>🟡 Seed ✅</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-10--crónicas-mejores-historias-y-datos-curiosos-nbaaba" target="_blank">Ver Fase 10</a></td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores, <strong>MVP Tracker</strong>, mapa de estadios y auditoría WCAG 2.1</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-11--trayectoria-de-jugadores-mvp-tracker-y-mapa-de-estadios" target="_blank">Ver Fase 11</a></td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos históricos icónicos y Top 3 leyendas por club</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-12--equipos-históricos-icónicos-y-top-3-leyendas-por-club" target="_blank">Ver Fase 12</a></td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Secciones exclusivas: Mundial de Básquet FIBA y JJOO (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-13--secciones-exclusivas-mundial-de-básquet-fiba-y-juegos-olímpicos-jjoo" target="_blank">Ver Fase 13</a></td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-14--suite-e2e-funcional-playwright-y-auditoría-de-regresión" target="_blank">Ver Fase 14</a></td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Hardening de seguridad (CSP, OWASP, rate limit) y observabilidad (Sentry, logs JSON)</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-15--hardening-de-seguridad-y-observabilidad" target="_blank">Ver Fase 15</a></td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Infraestructura Cloud (PostgreSQL TLS, deploy BackEnd/FrontEnd HTTPS) y lanzamiento</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-16--infraestructura-cloud-y-lanzamiento-a-producción" target="_blank">Ver Fase 16</a></td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Expansión multi-liga y Eliminatorias Sudamericanas / ventanas FIBA</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-17--expansión-multi-liga-y-eliminatorias-sudamericanas" target="_blank">Ver Fase 17</a></td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>☁️ Deploy en Producción</h2>

<h3>Arquitectura Cloud Objetivo (Fase 4)</h3>
<ul>
  <li><strong>Compute (API):</strong> Plataforma PaaS (Railway, Render o Fly.io) corriendo imagen oficial <code>oven/bun</code> ejecutando <code>bun run build</code> → <code>bun run start</code> (<code>bun run dist/index.js</code>) detrás de HTTPS.</li>
  <li><strong>Base de Datos:</strong> PostgreSQL gestionado (Neon o Supabase) con conexiones TLS (<code>sslmode=require</code>) y migraciones aplicadas en pipeline (<code>bun run db:migrate</code>).</li>
  <li><strong>Health Check:</strong> <code>GET /health</code> (y <code>/health/ready</code> con verificación de DB en Fase 4).</li>
</ul>

<h3>Variables de Entorno Productivas</h3>
<table>
  <thead>
    <tr>
      <th align="left">Variable</th>
      <th align="left">Requerida</th>
      <th align="left">Ejemplo / Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>DATABASE_URL</code></td>
      <td>✅ Sí</td>
      <td><code>postgresql://user:pass@host:5432/promiedos_nba?sslmode=require</code></td>
    </tr>
    <tr>
      <td><code>PORT</code></td>
      <td>Opcional</td>
      <td><code>3000</code> (inyectado automáticamente por la plataforma cloud)</td>
    </tr>
    <tr>
      <td><code>HOST</code></td>
      <td>Opcional</td>
      <td><code>0.0.0.0</code></td>
    </tr>
    <tr>
      <td><code>CORS_ORIGIN</code></td>
      <td>✅ Sí (prod)</td>
      <td><code>https://promiedos-nba.example.com</code> (nunca <code>*</code> en producción)</td>
    </tr>
    <tr>
      <td><code>NODE_ENV</code></td>
      <td>✅ Sí (prod)</td>
      <td><code>production</code></td>
    </tr>
  </tbody>
</table>

<p>
  👉 Manual detallado en <a href="./docs/guides/04_PRODUCTION_DEPLOY.md"><strong><code>docs/guides/04_PRODUCTION_DEPLOY.md</code></strong></a> y
  <a href="./docs/guides/05_TROUBLESHOOTING_RUNBOOK.md"><strong><code>docs/guides/05_TROUBLESHOOTING_RUNBOOK.md</code></strong></a>.
</p>

<hr/>

<h2>🔧 Setup Local Paso a Paso</h2>

<h3>1️⃣ Requisitos Previos</h3>
<ul>
  <li><strong>Bun</strong> <code>&gt;= 1.5.0</code></li>
  <li><strong>PostgreSQL</strong> <code>&gt;= 15</code> (local o contenedor Docker)</li>
</ul>

<h3>2️⃣ Clonar e Instalar</h3>
<pre><code>git clone https://github.com/agussantinelli/Promiedos-NBA-BackEnd.git
cd Promiedos-NBA-BackEnd
bun install
</code></pre>

<h3>3️⃣ Configurar <code>.env</code></h3>
<pre><code>DATABASE_URL=postgresql://postgres:password@localhost:5432/promiedos_nba
PORT=3000
HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
</code></pre>

<h3>4️⃣ Preparar Base de Datos y Levantar Servidor</h3>
<pre><code>bun run db:migrate
bun run db:seed
bun run db:seed-history
bun run dev
# Servidor disponible en http://localhost:3000
# Health check: GET http://localhost:3000/health
</code></pre>

<h3>💻 Comandos <code>bun</code> Disponibles</h3>
<table>
  <thead>
    <tr>
      <th align="left">Comando</th>
      <th align="left">Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>bun run dev</code></td>
      <td>Inicia el servidor en modo desarrollo con <strong>bun --watch src/index.ts</strong>.</td>
    </tr>
    <tr>
      <td><code>bun run typecheck</code></td>
      <td>Valida tipos TypeScript estrictos con <code>tsc --noEmit</code>.</td>
    </tr>
    <tr>
      <td><code>bun run build</code></td>
      <td>Empaqueta el proyecto a <code>dist/index.js</code> con <code>bun build --target bun</code>.</td>
    </tr>
    <tr>
      <td><code>bun run start</code></td>
      <td>Ejecuta el bundle productivo (<code>bun run dist/index.js</code>).</td>
    </tr>
    <tr>
      <td><code>bun test</code></td>
      <td>Ejecuta tests unitarios y de integración nativos con Bun.</td>
    </tr>
    <tr>
      <td><code>bun run lint</code></td>
      <td>Ejecuta ESLint con <code>--fix</code> sobre <code>src/**/*.ts</code>.</td>
    </tr>
    <tr>
      <td><code>bun run format</code></td>
      <td>Formatea el código fuente con Prettier.</td>
    </tr>
    <tr>
      <td><code>bun run db:migrate</code></td>
      <td>Aplica las migraciones pendientes de <code>src/db/migrations/</code> con Kysely <code>Migrator</code>.</td>
    </tr>
    <tr>
      <td><code>bun run db:seed</code></td>
      <td>Carga de forma idempotente la liga NBA, temporada activa, 30 franquicias y muestra inicial.</td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>📬 Contacto</h2>

<div align="center">
  <img src="https://img.shields.io/badge/Autor-Agustín%20Santinelli-2b3137?style=for-the-badge" alt="Autor"/>
  <a href="mailto:agustinsantinelli@gmail.com">
    <img src="https://img.shields.io/badge/Email-agustinsantinelli%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
  </a>
  <a href="https://github.com/agussantinelli" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-@agussantinelli-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</div>

<hr/>

<h2 align="left">⚖️ Licencia y Propiedad Intelectual</h2>

<p align="left">
  Este proyecto es <strong>propiedad intelectual privada</strong> de Agustín Santinelli. No se otorga ninguna licencia de uso abierto.
  Puedes consultar los términos detallados en el archivo <a href="./LICENSE"><code>LICENSE</code></a> incluido en este repositorio.
</p>

<p align="left">
  <em>
    ⚠️ <strong>Restricción Firme:</strong> Queda terminantemente prohibida la copia, reproducción, distribución o modificación de este código
    sin autorización expresa del autor. Este repositorio se publica exclusivamente como exhibición de portafolio profesional.
  </em>
</p>

<hr/>

<p><em>Promiedos NBA – Backend de alto rendimiento en Bun + Elysia para una plataforma estadística de baloncesto en español.</em></p>
