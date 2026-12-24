<h1 align="center">🏀 Promiedos NBA – BackEnd</h1>

<p align="center">
  <img src="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/src/lib/assets/logo-app-icon.png" alt="Promiedos NBA Logo" width="250" height="250">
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
  <img src="https://img.shields.io/badge/kysely--postgres--js-5.1.0-000000?style=for-the-badge" alt="kysely-postgres-js"/>
  <img src="https://img.shields.io/badge/PostgreSQL-postgres--js%203.4.11-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Bun%20Test-Testing-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun Test"/>
  <img src="https://img.shields.io/badge/ESLint-10.17.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"/>
  <img src="https://img.shields.io/badge/typescript--eslint-8.76.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="typescript-eslint"/>
  <img src="https://img.shields.io/badge/Prettier-3.10.3-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier"/>
  <img src="https://img.shields.io/badge/Sentry-11.29.0-362D59?style=for-the-badge&logo=sentry&logoColor=white" alt="Sentry"/>
  <img src="https://img.shields.io/badge/ESPN%20API%20%26%20RSS-Live%20Sync-CC0000?style=for-the-badge" alt="ESPN API & RSS"/>
</div>

<div align="center">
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
  <li><strong>Arquitectura liviana por capas</strong> (<code>routes → services → repositories → db</code>) con validación e inferencia de tipos mediante TypeBox (<code>t</code>).</li>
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
      <td><strong>Fase 4–8</strong></td>
      <td>Proveedores en vivo (ESPN/RSS), caché TTL, boxscores (<code>Stocks</code>), noticias, <code>/api/history/*</code>, Palmarés y Hall of Fame</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo NBA/ABA (<code>011</code>), <code>/api/players/:id/history</code>, <code>/api/teams/:id/history</code>, <code>/api/history/all-defensive</code> y sincronización de fotos (<code>db:sync-photos</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (fusión NBA–ABA, Atenas 2004, Shai×PG/Kawhi, veto CP3, Kobe, Magic)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores (<code>/api/players/:id/awards</code>, <code>/trajectory</code>), bio extendida (<code>013</code>), <strong>MVP Tracker</strong> (<code>/api/stats/mvp-tracker</code>) y coordenadas en <code>/api/teams</code></td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos Históricos icónicos (<code>/api/history/iconic-squads</code>), Mejor Jugador + Top 3 leyendas (<code>/api/teams/:id/legends</code>), <code>89</code> planteles campeones (<code>014</code>), Playoff Bracket (<code>/api/standings/playoffs</code>) y metadata de fase en partidos</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Auditoría de tamaño (límite blando <code>500</code> / duro <code>700</code> líneas) y división modular de providers, repositorios, seeders y servicios</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Hardening de seguridad (<code>CORS_ORIGIN</code>, OWASP, rate limit <code>429</code>) y observabilidad (<code>/health/ready</code>, logs JSON, <code>@sentry/bun</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop (<code>11</code> flujos / <code>22</code> tests)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Deploy Cloud en Producción (PostgreSQL TLS, BackEnd/FrontEnd HTTPS)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Monetización no invasiva con <strong>Google AdSense</strong> (<code>ads.txt</code>, <code>AdSlot</code> anti-CLS y CSP)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 18</strong></td>
      <td>Secciones exclusivas de <strong>Mundial de Básquet FIBA</strong> y <strong>JJOO</strong> (<code>/api/tournaments/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 19</strong></td>
      <td>Expansión multi-liga (solo partidos): <strong>Liga Nacional (LNB)</strong> y <strong>Eliminatorias Sudamericanas</strong> / ventanas FIBA</td>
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

<h3>Estado Actual (Fases 0–14 — Implementado)</h3>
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
      <td><code>/health</code> · <code>/health/ready</code></td>
      <td>✅ Implementado</td>
      <td>Liveness básico (<code>{ "status": "ok" }</code>) y readiness con <code>SELECT 1</code> contra PostgreSQL.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/teams</code> · <code>/:id</code> · <code>/:id/recent-games</code> · <code>/:id/games</code> · <code>/:id/roster</code> · <code>/:id/stats</code> · <code>/:id/hall-of-fame</code> · <code>/:id/history</code> · <code>/:id/legends</code></td>
      <td>✅ Implementado</td>
      <td>Listado filtrable, ficha de franquicia, calendario, plantel vigente, estadísticas, historia (relocalizaciones, escudos locales, dorsales, rivalidades, HOF) y Top 3 leyendas.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/games/today</code> · <code>/by-date</code> · <code>/live</code> · <code>/:id</code></td>
      <td>✅ Implementado</td>
      <td>Partidos del día (<code>America/Argentina/Buenos_Aires</code>), en vivo, por fecha, detalle con boxscore completo, broadcasters y fase (Regular/Play-In/Playoffs).</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/players</code> · <code>/:id</code> · <code>/:id/stats</code> · <code>/:id/history</code> · <code>/:id/awards</code> · <code>/:id/trajectory</code></td>
      <td>✅ Implementado</td>
      <td>Listado paginado/buscable, ficha personal (<code>632</code> bios), promedios (<code>Stocks</code>), vitrina histórica, premios y trayectoria por club.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/standings</code> · <code>/api/standings/playoffs</code> · <code>/api/stats/leaders</code> · <code>/api/stats/mvp-tracker</code> · <code>/api/news</code></td>
      <td>✅ Implementado</td>
      <td>Tabla de posiciones, cuadro Play-In/Playoffs automático, líderes estadísticos, MVP Tracker y noticias NBA vía RSS.</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/history/*</code></td>
      <td>✅ Implementado</td>
      <td><code>/mvps</code>, <code>/champions</code>, <code>/palmares</code>, <code>/hall-of-fame</code>, <code>/all-star</code>, <code>/all-nba</code>, <code>/all-defensive</code>, <code>/fact-of-the-day</code>, <code>/stories</code>, <code>/stories/:slug</code> e <code>/iconic-squads</code>.</td>
    </tr>
  </tbody>
</table>

<p>👉 Contratos completos y códigos HTTP en <a href="./docs/code/04_API_ENDPOINTS_CATALOG.md"><strong><code>docs/code/04_API_ENDPOINTS_CATALOG.md</code></strong></a>.</p>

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
      <td><strong>Observabilidad</strong></td>
      <td><code>@sentry/bun</code></td>
      <td><code>^11.29.0</code></td>
      <td>Captura de errores <code>5xx</code> en producción condicionada a <code>SENTRY_DSN</code>.</td>
    </tr>
    <tr>
      <td><strong>Lenguaje</strong></td>
      <td><code>typescript</code></td>
      <td><code>^5.9.3</code></td>
      <td>Chequeo estático estricto (<code>tsc --noEmit</code>).</td>
    </tr>
    <tr>
      <td><strong>Linting &amp; Formateo</strong></td>
      <td><code>eslint</code> / <code>typescript-eslint</code> / <code>prettier</code></td>
      <td><code>^10.17.0</code> / <code>^8.76.0</code> / <code>^3.10.3</code></td>
      <td>Calidad estática TypeScript y formato uniforme del código fuente.</td>
    </tr>
  </tbody>
</table>

<h3>Capas del Sistema</h3>
<ol>
  <li><strong>HTTP Layer (<code>src/routes/</code> + <code>src/app.ts</code>):</strong> Plugins Elysia por dominio (<code>teams</code>, <code>games</code>, <code>players</code>, <code>standings</code>, <code>stats</code>, <code>news</code>, <code>history</code>), validación TypeBox (<code>t</code>), rate limiting, cabeceras OWASP y respuestas HTTP.</li>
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
  El consumo de datos reales de la NBA se abstrae detrás del contrato <code>NbaDataProvider</code> para desacoplar completamente la API interna y el modelo relacional de las particularidades de cada fuente externa o feed de noticias.
</p>
<ul>
  <li><strong>Proveedores activos (<code>src/providers/</code>):</strong> <code>EspnNbaDataProvider</code> sincroniza scoreboard diario, standings, broadcasters oficiales, rosters completos y calendario de equipos; <code>RssNewsProvider</code> ingesta y normaliza titulares en tiempo real para <code>/api/news</code>.</li>
  <li><strong>Cliente HTTP resiliente (<code>http-client.ts</code>):</strong> Centraliza timeouts configurables, reintentos ante fallos transitorios y parseo validado mediante esquemas TypeBox antes de entregar datos a los servicios.</li>
  <li><strong>Caché LRU + TTL (<code>cache-store.ts</code>):</strong> Almacena respuestas calientes por clave de dominio (ej. partidos en vivo, líderes, noticias e historia) evitando sobrecargar las APIs externas y reduciendo drásticamente la latencia de respuesta.</li>
  <li><strong>Sincronización bajo demanda (<code>live-sync-service.ts</code>):</strong> Coordina la ingesta de jornadas, standings, boxscores faltantes y traspasos de roster, invalidando selectivamente las claves de caché afectadas tras persistir en PostgreSQL.</li>
  <li><strong>Aislamiento de fallos:</strong> Si una fuente externa responde con error o timeout, los proveedores registran el incidente y permiten servir datos ya persistidos sin derribar la API.</li>
</ul>

<hr/>

<h2>🧮 Lógica de Dominio NBA y Cómputo Estadístico</h2>
<p>
  Todas las reglas de negocio del baloncesto viven en funciones puras y servicios desacoplados tanto del transporte HTTP de Elysia como del query builder SQL de Kysely, facilitando su testeo determinista 1:1.
</p>
<ul>
  <li><strong>Métricas individuales y Stocks (<code>stats-math.ts</code>):</strong> Calcula promedios por partido (<code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>SPG</code>, <code>BPG</code>, <code>MPG</code>), porcentajes de tiro (<code>TC%</code>, <code>3P%</code>, <code>TL%</code>) y la métrica combinada <code>Stocks</code> (<code>steals + blocks</code>), protegiendo cada fórmula contra divisiones por cero.</li>
  <li><strong>Eficiencia colectiva de franquicias:</strong> Computa y persiste <code>Pace</code> (posesiones por partido), <code>ORtg</code> (puntos por cada 100 posesiones), <code>DRtg</code> (puntos permitidos por cada 100 posesiones) y <code>Net Rtg</code> en <code>team_season_stats</code>.</li>
  <li><strong>Rankings de líderes (<code>stats-service.ts</code>):</strong> Aplica la regla mínima del <code>70%</code> de partidos disputados por el equipo para calificar en <code>/api/stats/leaders</code> y soporta ordenamiento dinámico por cualquier categoría estadística.</li>
  <li><strong>Récords contextuales por partido:</strong> Calcula el récord acumulado de cada franquicia al momento exacto de partidos históricos finalizados, diferenciándolo de los récords vigentes en partidos programados o en vivo.</li>
  <li><strong>Zonas horarias y continuidad histórica:</strong> Resuelve la jornada NBA en <code>America/Argentina/Buenos_Aires</code> (<code>nba-date.ts</code>) y separa jugadores activos de leyendas históricas (<code>is_active</code>, <code>era</code>) manteniendo continuidad oficial NBA/ABA.</li>
</ul>

<hr/>

<h2>🗄️ Persistencia PostgreSQL, Migraciones y Seeding</h2>
<p>
  Toda la persistencia opera sobre PostgreSQL usando <strong>postgres-js</strong> y <strong>Kysely</strong> con <code>CamelCasePlugin</code>, manteniendo integridad referencial estricta entre entidades vivas y archivo histórico.
</p>
<ul>
  <li><strong>Migraciones versionadas (<code>001</code>–<code>014</code>):</strong> Cubren ligas, temporadas, franquicias con coordenadas y datos de arenas, <code>player_team_tenures</code> (historial de traspasos), boxscores completos, broadcasters, premios, campeonatos NBA/ABA con planteles completos, HOF, efemérides, crónicas, relocalizaciones, escudos históricos, dorsales retirados, rivalidades, biografías completas de jugadores, <code>franchise_legends</code> e <code>iconic_squads</code>.</li>
  <li><strong>Repositorios tipados (<code>src/repositories/</code>):</strong> Centralizan queries SQL explícitas sin <code>SELECT *</code>, usando índices compuestos, agregaciones <code>jsonArrayFrom</code> y transacciones explícitas (<code>trx</code>) para operaciones multi-tabla.</li>
  <li><strong>Seeding base idempotente (<code>db:seed</code>):</strong> Inicializa la liga NBA, la temporada activa y las 30 franquicias con sus fichas técnicas y detalles de estadio mediante <code>onConflict</code>.</li>
  <li><strong>Seeding histórico modular (<code>db:seed-history</code>):</strong> Unifica en <code>src/db/history/</code> los catálogos de jugadores/leyendas, <code>632</code> biografías completas (<code>player-bios.ts</code> + <code>player-bios-extra.ts</code>), premios (<code>MVP</code>, <code>FMVP</code>, <code>DPOY</code>, <code>ROY</code>, <code>6MOY</code>, <code>MIP</code>, <code>ALL_STAR</code>, <code>HOF</code>, anillos), campeonatos, rotaciones y planteles completos, récords, efemérides, perfiles, crónicas, relocalizaciones, escudos, dorsales retirados, rivalidades, Top 3 leyendas y equipos icónicos en una única transacción idempotente.</li>
  <li><strong>Integridad de esquema:</strong> Todos los tipos <code>Database</code>, <code>*Table</code> y <code>*Row</code> conviven en <code>src/db/schema.ts</code> sincronizados con cada migración.</li>
</ul>

<hr/>

<h2>🛡️ Validación TypeBox, Seguridad y Observabilidad</h2>
<p>
  Cada endpoint valida entradas y salidas en tiempo de ejecución mediante TypeBox nativo de Elysia, asegurando contratos predecibles hacia el FrontEnd y trazabilidad limpia ante cualquier incidente.
</p>
<ul>
  <li><strong>Hardening OWASP y Rate Limiting (<code>src/app.ts</code>, <code>rate-limiter.ts</code>):</strong> Inyecta <code>X-Content-Type-Options</code>, <code>X-Frame-Options</code>, <code>Referrer-Policy</code> y <code>Strict-Transport-Security</code>; limita peticiones en <code>/api/*</code> devolviendo <code>429</code> + <code>Retry-After</code>.</li>
  <li><strong>Validación de contratos (<code>src/routes/</code>):</strong> Parámetros de ruta, query strings y payloads se declaran con <code>t</code> de Elysia para rechazar entradas inválidas con <code>400 Bad Request</code> antes de alcanzar la capa de servicio.</li>
  <li><strong>Jerarquía de errores y Sentry (<code>errors.ts</code>, <code>sentry.ts</code>):</strong> Mapea <code>BadRequestError</code> (<code>400</code>), <code>NotFoundError</code> (<code>404</code>) y errores internos (<code>500</code>) en <code>.onError()</code> sin filtrar stack traces en producción, reportando <code>5xx</code> a <code>@sentry/bun</code>.</li>
  <li><strong>Configuración estricta (<code>env.ts</code>):</strong> Valida al arranque <code>DATABASE_URL</code>, <code>PORT</code>, <code>HOST</code>, <code>RATE_LIMIT_*</code>, <code>SENTRY_DSN</code> y <code>CORS_ORIGIN</code>, prohibiendo comodines (<code>*</code>) o URLs inválidas en producción.</li>
  <li><strong>Logging dual y Readiness (<code>logger.ts</code>, <code>/health/ready</code>):</strong> Emite JSON estructurado con redacción de secretos (<code>password</code>, <code>authorization</code>, <code>token</code>, <code>dsn</code>) en producción, salida legible en dev y verifica conectividad PostgreSQL en <code>GET /health/ready</code>.</li>
  <li><strong>Correlación de requests:</strong> Asigna un <code>x-request-id</code> único por petición para seguir fallos de extremo a extremo junto a los hooks del FrontEnd.</li>
</ul>

<hr/>

<h2>🧪 Estrategia de Testing</h2>

<blockquote>
  <p><strong>Estado real actual (Fases 0–14 completadas):</strong> <code>bun test</code> ejecuta <code>136</code> tests en <code>31</code> archivos (<code>26</code> suites unitarias con <code>114</code> casos en <code>services/</code>, <code>utils/</code>, <code>providers/</code> y <code>repositories/</code> + <code>5</code> suites de integración HTTP con <code>22</code> casos usando <code>app.handle(new Request(...))</code>).</p>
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
      <td><strong>Unit &amp; Integration Tests</strong></td>
      <td><code>31</code> archivos / <code>136</code> tests</td>
      <td><code>bun test</code> (<code>src/*/tests/</code> + <code>tests/integration/</code>)</td>
      <td><strong>Obligatorio 1:1</strong> en <code>services/</code> y <code>utils/</code>, cobertura en <code>providers/</code> y <code>repositories/</code> + flujos HTTP con TypeBox y Kysely.</td>
    </tr>
    <tr>
      <td><strong>E2E Tests</strong></td>
      <td><code>0</code> (residen en FrontEnd)</td>
      <td>Playwright (ejecutado desde <code>Promiedos-NBA-FrontEnd</code> en Fase 15)</td>
      <td>Flujos completos usuario → UI → API → DB.</td>
    </tr>
  </tbody>
</table>

<h3>Comandos de Verificación y Base de Datos</h3>
<pre><code># Chequeo de tipos TypeScript estricto
bun run typecheck
# Bundle productivo para Bun
bun run build
# Formateo con Prettier, linting ESLint y auditoría de dependencias
bun run format
bun run lint
bun audit
# Suite unitaria e integración (136 tests en 31 archivos)
bun test
# Migraciones, seeding idempotente y fotos de jugadores
bun run db:migrate
bun run db:seed
bun run db:seed-history
bun run db:sync-photos
</code></pre>

<p>👉 Ver guía completa en <a href="./docs/guides/02_TESTING.md"><strong><code>docs/guides/02_TESTING.md</code></strong></a>.</p>

<hr/>

<h2>📁 Estructura Real del Proyecto</h2>

<pre><code>Promiedos-NBA-BackEnd/
├── .agent/
│   ├── AGENTS.md                           # Guía operativa maestra para agentes IA y devs
│   └── skills/                             # 22 skills normativas atómicas
├── .github/workflows/ci.yml                # CI base (typecheck, lint, test, build)
├── docs/
│   ├── code/                               # Arquitectura, dominio/DB, seguridad, API y ADRs
│   ├── tech/                               # Stack, Bun, Elysia, Kysely, ingesta/caché y cloud
│   └── guides/                             # Setup, testing, convenciones, deploy y runbook
├── src/
│   ├── db/                                 # Conexión Kysely, migraciones (001–014), history/, seeders/, seed y seed-history
│   ├── providers/                          # espn-nba-provider, espn-schemas, espn-mappers, rss-news-provider, http-client y caché
│   ├── repositories/                       # Queries Kysely modulares (history-*, stats-repository-types) (+ tests/)
│   ├── routes/                             # Plugins Elysia por dominio (/api/*)
│   ├── services/                           # Lógica de dominio desacoplada (+ tests/)
│   ├── types/                              # DTOs y contratos por dominio
│   ├── utils/                              # Env, errores, logger, rate-limiter, sentry y fechas NBA (+ tests/)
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
  <li><a href="./.agent/skills/global-skills/SKILL.md"><strong><code>.agent/skills/global-skills/SKILL.md</code></strong></a> — Índice central de las 22 skills normativas del BackEnd.</li>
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
      <td>Archivo histórico (NBA/ABA, Palmarés, HoF, Dato del día) e historia del club (<code>009</code>–<code>010</code>)</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-8--archivo-histórico-palmarés-y-hall-of-fame" target="_blank">Ver Fase 8</a></td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo (relocalizaciones, escudos, quintetos, FMVP, series, dorsales retirados)</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-9--seeding-histórico-masivo-y-recapitulación-integral-nbaaba" target="_blank">Ver Fase 9</a></td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (<code>/history/stories</code>)</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-10--crónicas-mejores-historias-y-datos-curiosos-nbaaba" target="_blank">Ver Fase 10</a></td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores, <strong>MVP Tracker</strong>, mapa de estadios y auditoría WCAG 2.1</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-11--trayectoria-de-jugadores-mvp-tracker-y-mapa-de-estadios" target="_blank">Ver Fase 11</a></td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos históricos icónicos, Top 3 leyendas, Playoff Bracket / Play-In y ScoreCard por fase</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-12--equipos-históricos-icónicos-top-3-leyendas-y-cuadro-de-playoffs" target="_blank">Ver Fase 12</a></td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Auditoría de tamaño (500/700 líneas) y división modular de providers, repositorios, seeders y servicios</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-13--auditoría-de-tamaño-modularización-y-granularización-de-componentes" target="_blank">Ver Fase 13</a></td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Hardening de seguridad (CSP, OWASP, rate limit) y observabilidad (Sentry, logs JSON)</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-14--hardening-de-seguridad-y-observabilidad" target="_blank">Ver Fase 14</a></td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop</td>
      <td>✅ Completada</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-15--suite-e2e-funcional-playwright-y-auditoría-de-regresión" target="_blank">Ver Fase 15</a></td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Infraestructura Cloud (PostgreSQL TLS, deploy BackEnd/FrontEnd HTTPS) y lanzamiento</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-16--infraestructura-cloud-y-lanzamiento-a-producción" target="_blank">Ver Fase 16</a></td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Monetización no invasiva: Google AdSense (<code>ads.txt</code>, <code>AdSlot</code> sin CLS y ajuste CSP)</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-17--monetización-no-invasiva-google-adsense" target="_blank">Ver Fase 17</a></td>
    </tr>
    <tr>
      <td><strong>Fase 18</strong></td>
      <td>Secciones exclusivas: Mundial de Básquet FIBA y JJOO (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-18--secciones-exclusivas-mundial-de-básquet-fiba-y-juegos-olímpicos-jjoo" target="_blank">Ver Fase 18</a></td>
    </tr>
    <tr>
      <td><strong>Fase 19</strong></td>
      <td>Expansión multi-liga (solo partidos): Liga Nacional (LNB) y Eliminatorias Sudamericanas</td>
      <td>⬜ Pendiente</td>
      <td><a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/ROADMAP.md#fase-19--expansión-multi-liga-solo-partidos-liga-nacional-y-eliminatorias-sudamericanas" target="_blank">Ver Fase 19</a></td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>☁️ Deploy en Producción</h2>

<h3>Arquitectura Cloud Objetivo (Fase 16)</h3>
<ul>
  <li><strong>Compute (API):</strong> <strong>Railway</strong> (elegido: servicio Bun con imagen <code>oven/bun</code> o Railpack) ejecutando <code>bun run build</code> → <code>bun run start</code> (<code>bun run dist/index.js</code>) detrás de HTTPS.</li>
  <li><strong>Base de Datos:</strong> PostgreSQL gestionado (Railway PostgreSQL, Neon o Supabase) con conexiones TLS (<code>sslmode=require</code>) y migraciones aplicadas en pipeline (<code>bun run db:migrate</code>).</li>
  <li><strong>Health &amp; Readiness:</strong> <code>GET /health</code> (liveness) y <code>GET /health/ready</code> (verificación real <code>SELECT 1</code> contra PostgreSQL).</li>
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
    <tr>
      <td><code>RATE_LIMIT_MAX</code> / <code>RATE_LIMIT_WINDOW_MS</code></td>
      <td>Opcional</td>
      <td><code>120</code> / <code>60000</code> (límite de requests por IP sobre <code>/api/*</code>)</td>
    </tr>
    <tr>
      <td><code>SENTRY_DSN</code></td>
      <td>Opcional</td>
      <td>DSN privado de Sentry para captura de excepciones <code>5xx</code></td>
    </tr>
    <tr>
      <td><code>ENABLE_LIVE_SYNC</code></td>
      <td>Opcional</td>
      <td><code>true</code> / <code>false</code> (habilita sincronización en vivo con URLs <code>NBA_*</code> en <code>.env.example</code>)</td>
    </tr>
  </tbody>
</table>

<p>
  👉 Manual detallado en <a href="./docs/guides/04_PRODUCTION_DEPLOY.md"><strong><code>docs/guides/04_PRODUCTION_DEPLOY.md</code></strong></a>,
  <a href="./docs/guides/05_TROUBLESHOOTING_RUNBOOK.md"><strong><code>docs/guides/05_TROUBLESHOOTING_RUNBOOK.md</code></strong></a> y la
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd/blob/main/docs/guides/07_EXTERNAL_INTEGRATIONS_GUIDE.md" target="_blank"><strong>guía de integraciones externas</strong></a>.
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
<pre><code>cp .env.example .env
# Ajustar DATABASE_URL, CORS_ORIGIN y opcionalmente SENTRY_DSN / ENABLE_LIVE_SYNC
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
      <td>Ejecuta ESLint sobre <code>src/**/*.ts</code> sin modificar archivos.</td>
    </tr>
    <tr>
      <td><code>bun run lint:fix</code></td>
      <td>Ejecuta ESLint con <code>--fix</code> sobre <code>src/**/*.ts</code>.</td>
    </tr>
    <tr>
      <td><code>bun run format</code></td>
      <td>Formatea <code>src/**/*.ts</code> y <code>tests/**/*.ts</code> con Prettier.</td>
    </tr>
    <tr>
      <td><code>bun run format:check</code></td>
      <td>Verifica el formato Prettier sin modificar archivos.</td>
    </tr>
    <tr>
      <td><code>bun run db:migrate</code></td>
      <td>Aplica las migraciones pendientes de <code>src/db/migrations/</code> con Kysely <code>Migrator</code>.</td>
    </tr>
    <tr>
      <td><code>bun run db:seed</code></td>
      <td>Carga de forma idempotente la liga NBA, temporada activa, 30 franquicias y muestra inicial.</td>
    </tr>
    <tr>
      <td><code>bun run db:seed-history</code></td>
      <td>Ejecuta el seeding histórico completo NBA/ABA (<code>src/db/seeders/*</code>).</td>
    </tr>
    <tr>
      <td><code>bun run db:sync-photos</code></td>
      <td>Sincroniza fotos carnet de jugadores en <code>players.photo_url</code>.</td>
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
