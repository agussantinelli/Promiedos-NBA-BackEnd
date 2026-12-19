<h1 align="center">🏀 Promiedos NBA – BackEnd</h1>

<div align="center">
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/💻%20Repo%20Frontend-SvelteKit%202%20%7C%20Svelte%205-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="Repo Frontend"/>
  </a>
  <a href="https://github.com/agussantinelli/Promiedos-NBA-BackEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/⚙️%20Repo%20Backend-Fastify%205%20%7C%20PostgreSQL-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Repo Backend"/>
  </a>
  <a href="https://github.com/agussantinelli" target="_blank">
    <img src="https://img.shields.io/badge/👤%20Autor-Agustín%20Santinelli-181717?style=for-the-badge&logo=github&logoColor=white" alt="Autor"/>
  </a>
</div>

<div align="center">
  <img src="https://img.shields.io/badge/API%20Live-Pre--Production%20(Fase%200)-yellow?style=for-the-badge&logo=statuspage&logoColor=black" alt="Live Health Status"/>
  <img src="https://img.shields.io/badge/Health%20Endpoint-GET%20%2Fhealth-2ea44f?style=for-the-badge" alt="Health Endpoint"/>
  <img src="https://img.shields.io/badge/Tests-0%20Unit%20%7C%200%20Int%20%7C%200%20E2E-lightgrey?style=for-the-badge&logo=vitest&logoColor=black" alt="Testing Status"/>
  <img src="https://img.shields.io/badge/CI%2FCD-Pendiente%20(Fase%200)-informational?style=for-the-badge&logo=githubactions&logoColor=white" alt="CI/CD Status"/>
</div>

<div align="center">
  <img src="https://img.shields.io/badge/Fastify-5.3.3-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify"/>
  <img src="https://img.shields.io/badge/Drizzle%20ORM-0.44.0-C5F74F?style=for-the-badge&logoColor=black" alt="Drizzle ORM"/>
  <img src="https://img.shields.io/badge/PostgreSQL-postgres--js%203.4.7-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/TypeScript-5.7.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/pnpm-Package%20Manager-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm"/>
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
  <strong>Fastify v5</strong>, <strong>Drizzle ORM</strong> y <strong>PostgreSQL</strong> sobre Node.js (ESM + TypeScript strict).
</p>

<h3>Propuesta de Valor</h3>
<ul>
  <li><strong>Fuente única de verdad en español</strong> para resultados en vivo, boxscores, clasificaciones, estadísticas avanzadas (<code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>BPG</code>, <code>SPG</code>, <code>Stocks</code>, eficiencia) y memoria histórica de la NBA (campeonatos, finales, MVP, All-Star, Hall of Fame).</li>
  <li><strong>Arquitectura liviana por capas</strong> (<code>routes → services → db</code>) sin overhead de frameworks monolíticos.</li>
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
      <td>Fundación, scaffold Fastify + Drizzle, documentación y gobierno <code>.agent/</code></td>
      <td>🟡 En progreso</td>
    </tr>
    <tr>
      <td><strong>Fase 1</strong></td>
      <td>Core NBA (<code>teams</code>, <code>games</code>, <code>players</code>), migraciones/seeds y baseline de Vitest</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 2</strong></td>
      <td>Estadísticas avanzadas, boxscores completos y archivo histórico</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 3</strong></td>
      <td>Ingesta externa resiliente, datos en vivo y capa de caché</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 4</strong></td>
      <td>Hardening OWASP, observabilidad, E2E y deploy en producción</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 5</strong></td>
      <td>Expansión multi-liga (FIBA, EuroLeague, ACB, LNB, G League)</td>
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

<h3>Estado Actual (Fase 0 — Implementado)</h3>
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
      <td><strong>Framework HTTP</strong></td>
      <td><code>fastify</code></td>
      <td><code>^5.3.3</code></td>
      <td>Servidor API REST minimalista, validación JSON Schema y logging Pino.</td>
    </tr>
    <tr>
      <td><strong>CORS</strong></td>
      <td><code>@fastify/cors</code></td>
      <td><code>^10.0.2</code></td>
      <td>Control de orígenes permitidos para el FrontEnd SvelteKit.</td>
    </tr>
    <tr>
      <td><strong>ORM / Query Builder</strong></td>
      <td><code>drizzle-orm</code></td>
      <td><code>^0.44.0</code></td>
      <td>Acceso SQL type-safe sin codegen ni overhead en runtime.</td>
    </tr>
    <tr>
      <td><strong>Driver PostgreSQL</strong></td>
      <td><code>postgres</code> (<code>postgres-js</code>)</td>
      <td><code>^3.4.7</code></td>
      <td>Cliente PostgreSQL moderno para Node.js.</td>
    </tr>
    <tr>
      <td><strong>Migraciones / Studio</strong></td>
      <td><code>drizzle-kit</code></td>
      <td><code>^0.31.0</code></td>
      <td>Generación, aplicación de migraciones SQL y Drizzle Studio.</td>
    </tr>
    <tr>
      <td><strong>Variables de Entorno</strong></td>
      <td><code>dotenv</code></td>
      <td><code>^16.5.0</code></td>
      <td>Carga de configuración local desde <code>.env</code>.</td>
    </tr>
    <tr>
      <td><strong>Lenguaje</strong></td>
      <td><code>typescript</code></td>
      <td><code>^5.7.3</code></td>
      <td>Tipado estático estricto (<code>strict: true</code>, ESM <code>NodeNext</code>).</td>
    </tr>
    <tr>
      <td><strong>Dev Runner</strong></td>
      <td><code>tsx</code></td>
      <td><code>^4.19.3</code></td>
      <td>Ejecución en desarrollo con watch sin compilación previa.</td>
    </tr>
    <tr>
      <td><strong>Tipados Runtime</strong></td>
      <td><code>@types/node</code></td>
      <td><code>^22.10.7</code></td>
      <td>Definiciones TypeScript para Node.js 22+.</td>
    </tr>
    <tr>
      <td><strong>Formateo</strong></td>
      <td><code>prettier</code></td>
      <td><code>^3.4.2</code></td>
      <td>Formato consistente del código fuente.</td>
    </tr>
  </tbody>
</table>

<h3>Capas del Sistema</h3>
<ol>
  <li><strong>HTTP Layer (<code>src/routes/</code> — planificada Fase 1 + <code>src/index.ts</code>):</strong> Plugins Fastify por dominio, validación de entrada con JSON Schema y respuestas HTTP. Sin lógica de negocio.</li>
  <li><strong>Service Layer (<code>src/services/</code> — planificada Fase 1):</strong> Reglas de dominio NBA, agregaciones estadísticas, coordinación de caché y llamadas a Drizzle.</li>
  <li><strong>Data Layer (<code>src/db/</code>):</strong> Conexión <code>postgres-js</code> (<code>src/db/index.ts</code>) y esquema relacional único (<code>src/db/schema.ts</code> — actualmente con <code>teams</code>, <code>players</code>, <code>games</code>, <code>player_stats</code>).</li>
</ol>

<p>
  👉 Profundizar en <a href="./docs/code/01_ARCHITECTURE.md"><strong><code>docs/code/01_ARCHITECTURE.md</code></strong></a> y
  <a href="./docs/tech/01_BACKEND_STACK.md"><strong><code>docs/tech/01_BACKEND_STACK.md</code></strong></a>.
</p>

<hr/>

<h2>🧪 Estrategia de Testing</h2>

<blockquote>
  <p><strong>Estado real actual (Fase 0):</strong> El repositorio se encuentra en etapa fundacional y aún no tiene configurado el test runner (Vitest se integra al inicio de la <strong>Fase 1</strong>).</p>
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
      <td><code>0</code> archivos / <code>0</code> tests</td>
      <td>Vitest (<code>.spec.ts</code> colocated)</td>
      <td><strong>Obligatorio 1:1</strong> para cada archivo en <code>src/services/</code> y <code>src/utils/</code> (<code>test-enforcement</code>).</td>
    </tr>
    <tr>
      <td><strong>Integration Tests</strong></td>
      <td><code>0</code> archivos / <code>0</code> tests</td>
      <td>Vitest + <code>fastify.inject()</code> + PostgreSQL de test</td>
      <td>Flujos HTTP completos, validación de schemas y queries reales Drizzle.</td>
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
<pre><code># Compilación y chequeo de tipos estricto (disponible hoy)
pnpm build
# Formateo con Prettier (disponible hoy)
pnpm format
# Linting (script definido; requiere instalar ESLint en cierre de Fase 0)
pnpm lint
# Tests (se habilitarán con Vitest al inicio de Fase 1)
# pnpm test
# pnpm test:unit
# pnpm test:integration
</code></pre>

<p>👉 Ver guía completa en <a href="./docs/guides/02_TESTING.md"><strong><code>docs/guides/02_TESTING.md</code></strong></a>.</p>

<hr/>

<h2>📁 Estructura Real del Proyecto</h2>

<pre><code>Promiedos-NBA-BackEnd/
├── .agent/
│   ├── AGENTS.md                           # Guía operativa maestra para agentes IA y devs
│   └── skills/                             # Skills normativas atómicas (17 skills)
│       ├── code-quality/SKILL.md
│       ├── drizzle/SKILL.md
│       ├── fastify/SKILL.md
│       ├── global-context/SKILL.md
│       ├── global-skills/SKILL.md
│       ├── integration-testing/SKILL.md
│       ├── naming-conventions/SKILL.md
│       ├── nba-domain/SKILL.md
│       ├── no-browser/SKILL.md
│       ├── node/SKILL.md
│       ├── observability/SKILL.md
│       ├── production-deploy/SKILL.md
│       ├── readme-auto-sync/SKILL.md
│       ├── security/SKILL.md
│       ├── skill-generator/SKILL.md
│       ├── test/SKILL.md
│       └── test-enforcement/SKILL.md
├── docs/
│   ├── code/
│   │   ├── 01_ARCHITECTURE.md              # Capas, árbol, encastre y ciclo de vida
│   │   ├── 02_DOMAIN_AND_PERSISTENCE.md    # Dominio NBA, entidades Drizzle y caché
│   │   ├── 03_SECURITY.md                  # CORS, Helmet, Rate Limit, secretos y OWASP
│   │   ├── 04_API_ENDPOINTS.md             # Catálogo vivo de rutas y contratos REST
│   │   └── 05_DESIGN_DECISIONS.md          # ADRs numerados (ADR-01..ADR-06)
│   ├── tech/
│   │   ├── 01_BACKEND_STACK.md             # Stack completo, versiones y scripts
│   │   ├── 02_DATABASE_AND_DRIZZLE.md      # PostgreSQL, Drizzle ORM y migraciones
│   │   ├── 03_DATA_INGESTION_AND_CACHE.md  # Ingesta externa resiliente y estrategia caché
│   │   └── 04_OBSERVABILITY_AND_CLOUD.md   # Pino, health checks, Sentry e infra cloud
│   └── guides/
│       ├── 01_GETTING_STARTED.md           # Setup local paso a paso
│       ├── 02_TESTING.md                   # Pirámide de pruebas y auditoría
│       ├── 03_CONVENTIONS.md               # Convenciones de código y naming
│       ├── 04_PRODUCTION_DEPLOY.md         # Manual de despliegue productivo
│       └── 05_TROUBLESHOOTING_RUNBOOK.md   # Runbook de incidencias y diagnóstico
├── src/
│   ├── db/
│   │   ├── index.ts                        # Conexión Drizzle ORM + postgres-js
│   │   └── schema.ts                       # Tablas iniciales (teams, players, games, player_stats)
│   └── index.ts                            # Punto de entrada Fastify v5 + CORS + GET /health
├── .env                                    # Variables locales (ignorado por git)
├── .gitignore
├── .npmrc
├── .prettierrc
├── drizzle.config.ts                       # Configuración de Drizzle Kit
├── LICENSE                                 # Copyright All Rights Reserved
├── package.json
├── pnpm-lock.yaml
├── README.md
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
  <li><a href="./.agent/skills/global-skills/SKILL.md"><strong><code>.agent/skills/global-skills/SKILL.md</code></strong></a> — Índice central de las 17 skills normativas del BackEnd.</li>
</ul>

<h3>Documentación Técnica Profunda (<code>docs/</code>)</h3>
<ul>
  <li>
    <strong>Código y Arquitectura (<a href="./docs/code/"><code>docs/code/</code></a>):</strong>
    <a href="./docs/code/01_ARCHITECTURE.md"><code>01_ARCHITECTURE.md</code></a> ·
    <a href="./docs/code/02_DOMAIN_AND_PERSISTENCE.md"><code>02_DOMAIN_AND_PERSISTENCE.md</code></a> ·
    <a href="./docs/code/03_SECURITY.md"><code>03_SECURITY.md</code></a> ·
    <a href="./docs/code/04_API_ENDPOINTS.md"><code>04_API_ENDPOINTS.md</code></a> ·
    <a href="./docs/code/05_DESIGN_DECISIONS.md"><code>05_DESIGN_DECISIONS.md</code></a>
  </li>
  <li>
    <strong>Tecnologías e Integraciones (<a href="./docs/tech/"><code>docs/tech/</code></a>):</strong>
    <a href="./docs/tech/01_BACKEND_STACK.md"><code>01_BACKEND_STACK.md</code></a> ·
    <a href="./docs/tech/02_DATABASE_AND_DRIZZLE.md"><code>02_DATABASE_AND_DRIZZLE.md</code></a> ·
    <a href="./docs/tech/03_DATA_INGESTION_AND_CACHE.md"><code>03_DATA_INGESTION_AND_CACHE.md</code></a> ·
    <a href="./docs/tech/04_OBSERVABILITY_AND_CLOUD.md"><code>04_OBSERVABILITY_AND_CLOUD.md</code></a>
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
      <td>Fundación, documentación y gobierno técnico</td>
      <td>🟡 En progreso</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-0--fundación-y-gobierno-técnico" target="_blank">Ver Fase 0</a></td>
    </tr>
    <tr>
      <td><strong>Fase 1</strong></td>
      <td>Core NBA (<code>teams</code>, <code>games</code>, <code>players</code>) + Vitest</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-1--core-nba--testing-baseline" target="_blank">Ver Fase 1</a></td>
    </tr>
    <tr>
      <td><strong>Fase 2</strong></td>
      <td>Estadísticas avanzadas, boxscores e historia</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-2--estadísticas-boxscores-e-historia" target="_blank">Ver Fase 2</a></td>
    </tr>
    <tr>
      <td><strong>Fase 3</strong></td>
      <td>Ingesta externa resiliente, datos en vivo y caché</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-3--datos-en-vivo-ingesta-y-caché" target="_blank">Ver Fase 3</a></td>
    </tr>
    <tr>
      <td><strong>Fase 4</strong></td>
      <td>Hardening OWASP, observabilidad, E2E y producción</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-4--hardening-observabilidad-y-producción" target="_blank">Ver Fase 4</a></td>
    </tr>
    <tr>
      <td><strong>Fase 5</strong></td>
      <td>Expansión multi-liga (JJOO, EuroLeague, ACB, LNB)</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-5--expansión-multi-liga" target="_blank">Ver Fase 5</a></td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>☁️ Deploy en Producción</h2>

<h3>Arquitectura Cloud Objetivo (Fase 4)</h3>
<ul>
  <li><strong>Compute (API):</strong> Plataforma Node.js gestionada (Railway, Render o Fly.io) ejecutando <code>pnpm build</code> → <code>pnpm start</code> (<code>node dist/index.js</code>) detrás de HTTPS.</li>
  <li><strong>Base de Datos:</strong> PostgreSQL gestionado (Neon o Supabase) con conexiones TLS (<code>sslmode=require</code>) y migraciones aplicadas en pipeline (<code>pnpm db:migrate</code>).</li>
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
  <li><strong>Node.js</strong> <code>&gt;= 22.x</code></li>
  <li><strong>pnpm</strong> <code>&gt;= 9.x</code></li>
  <li><strong>PostgreSQL</strong> <code>&gt;= 15</code> (local o contenedor Docker)</li>
</ul>

<h3>2️⃣ Clonar e Instalar</h3>
<pre><code>git clone https://github.com/agussantinelli/Promiedos-NBA-BackEnd.git
cd Promiedos-NBA-BackEnd
pnpm install
</code></pre>

<h3>3️⃣ Configurar <code>.env</code></h3>
<pre><code>DATABASE_URL=postgresql://postgres:password@localhost:5432/promiedos_nba
PORT=3000
HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
</code></pre>

<h3>4️⃣ Preparar Base de Datos y Levantar Servidor</h3>
<pre><code>pnpm db:generate
pnpm db:migrate
pnpm dev
# Servidor disponible en http://localhost:3000
# Health check: GET http://localhost:3000/health
</code></pre>

<h3>💻 Comandos <code>pnpm</code> Disponibles</h3>
<table>
  <thead>
    <tr>
      <th align="left">Comando</th>
      <th align="left">Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>pnpm dev</code></td>
      <td>Inicia el servidor en modo desarrollo con <strong>tsx watch src/index.ts</strong>.</td>
    </tr>
    <tr>
      <td><code>pnpm build</code></td>
      <td>Compila TypeScript a <code>dist/</code> con chequeo estricto (<code>tsc</code>).</td>
    </tr>
    <tr>
      <td><code>pnpm start</code></td>
      <td>Ejecuta el build de producción (<code>node dist/index.js</code>).</td>
    </tr>
    <tr>
      <td><code>pnpm lint</code></td>
      <td>Ejecuta ESLint con <code>--fix</code> sobre <code>src/**/*.ts</code>.</td>
    </tr>
    <tr>
      <td><code>pnpm format</code></td>
      <td>Formatea el código fuente con Prettier.</td>
    </tr>
    <tr>
      <td><code>pnpm db:generate</code></td>
      <td>Genera migraciones SQL desde <code>src/db/schema.ts</code> con Drizzle Kit.</td>
    </tr>
    <tr>
      <td><code>pnpm db:migrate</code></td>
      <td>Aplica las migraciones pendientes sobre PostgreSQL.</td>
    </tr>
    <tr>
      <td><code>pnpm db:studio</code></td>
      <td>Abre Drizzle Studio para inspeccionar la base de datos.</td>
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

<p><em>Promiedos NBA – Backend de alto rendimiento para una plataforma estadística de baloncesto en español.</em></p>
