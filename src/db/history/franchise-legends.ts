import type { HistoryPlayerSeed } from './types';

export interface FranchiseLegendSeed {
  teamAbbr: string;
  rank: 1 | 2 | 3;
  playerKey: string;
  yearsWithTeam: string;
  statsSummary: string;
  achievements: string[];
  bioSummary: string;
}

export const LEGENDS_EXTRA_PLAYERS: HistoryPlayerSeed[] = [
  {
    key: 'kemba-walker',
    firstName: 'Kemba',
    lastName: 'Walker',
    teamAbbr: 'CHA',
    position: 'G',
    jerseyNumber: 15,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'mark-price',
    firstName: 'Mark',
    lastName: 'Price',
    teamAbbr: 'CLE',
    position: 'G',
    jerseyNumber: 25,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'john-wall',
    firstName: 'John',
    lastName: 'Wall',
    teamAbbr: 'WAS',
    position: 'G',
    jerseyNumber: 2,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'alex-english',
    firstName: 'Alex',
    lastName: 'English',
    teamAbbr: 'DEN',
    position: 'F',
    jerseyNumber: 2,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'elvin-hayes',
    firstName: 'Elvin',
    lastName: 'Hayes',
    teamAbbr: 'WAS',
    position: 'F',
    jerseyNumber: 11,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'pete-maravich',
    firstName: 'Pete',
    lastName: 'Maravich',
    teamAbbr: 'UTA',
    position: 'G',
    jerseyNumber: 7,
    isActive: false,
    era: 'NBA',
  },
];

export const FRANCHISE_LEGENDS: FranchiseLegendSeed[] = [
  {
    teamAbbr: 'ATL',
    rank: 1,
    playerKey: 'dominique-wilkins',
    yearsWithTeam: '1982–1994',
    statsSummary: '26.4 PPG · 6.9 RPG · 2.6 APG · 1.4 SPG',
    achievements: [
      '9× All-Star con Hawks',
      '7× All-NBA (1× 1.º)',
      'Líder anotador NBA (1986)',
      'Máximo anotador histórico de la franquicia (23.292 pts)',
    ],
    bioSummary:
      'Conocido como "The Human Highlight Film", definió la identidad aérea de Atlanta durante más de una década y es el mayor emblema histórico del club.',
  },
  {
    teamAbbr: 'ATL',
    rank: 2,
    playerKey: 'bob-pettit',
    yearsWithTeam: '1954–1965',
    statsSummary: '26.4 PPG · 16.2 RPG · 3.0 APG',
    achievements: [
      'Campeón NBA 1958 (St. Louis)',
      '2× MVP NBA (1956, 1959)',
      '11× All-Star · 10× All-NBA 1.º',
      '4× All-Star Game MVP',
    ],
    bioSummary:
      'Primer MVP de la historia de la NBA y líder del único campeonato de la franquicia en 1958 frente a los Celtics de Bill Russell.',
  },
  {
    teamAbbr: 'ATL',
    rank: 3,
    playerKey: 'trae-young',
    yearsWithTeam: '2018–2025',
    statsSummary: '25.5 PPG · 9.8 APG · 3.5 RPG',
    achievements: [
      '4× All-Star con Hawks',
      'All-NBA 3.º (2022)',
      'Líder histórico de Hawks en asistencias y triples',
      'Finales del Este 2021',
    ],
    bioSummary:
      'Motor ofensivo de la era moderna en Atlanta; llevó al equipo a las Finales del Este en 2021 y rompió las marcas históricas de pases y triples del club.',
  },
  {
    teamAbbr: 'BOS',
    rank: 1,
    playerKey: 'bill-russell',
    yearsWithTeam: '1956–1969',
    statsSummary: '15.1 PPG · 22.5 RPG · 4.3 APG',
    achievements: [
      '11× Campeón NBA (8 seguidos)',
      '5× MVP NBA',
      '12× All-Star · 11× All-NBA',
      '10-0 en Juegos 7 de Playoffs',
    ],
    bioSummary:
      'El máximo ganador en la historia del deporte profesional norteamericano y arquitecto defensivo de la dinastía más dominante de la NBA.',
  },
  {
    teamAbbr: 'BOS',
    rank: 2,
    playerKey: 'larry-bird',
    yearsWithTeam: '1979–1992',
    statsSummary: '24.3 PPG · 10.0 RPG · 6.3 APG · 1.7 SPG',
    achievements: [
      '3× Campeón NBA (1981, 1984, 1986)',
      '3× MVP consecutivos (1984–1986)',
      '2× Finals MVP · ROY 1980',
      '9× All-NBA 1.º · Club 50-40-90 (2×)',
    ],
    bioSummary:
      'Genio competitivo, pasador sublime y tirador letal que devolvió la mística a Boston y protagonizó junto a Magic Johnson el renacer global de la liga.',
  },
  {
    teamAbbr: 'BOS',
    rank: 3,
    playerKey: 'john-havlicek',
    yearsWithTeam: '1962–1978',
    statsSummary: '20.8 PPG · 6.3 RPG · 4.8 APG',
    achievements: [
      '8× Campeón NBA (8-0 en Finales)',
      'Finals MVP 1974',
      '13× All-Star · 11× All-NBA · 8× All-Defensive',
      'Máximo anotador histórico de Celtics (26.395 pts)',
    ],
    bioSummary:
      'Puente invicto entre las dinastías de los 60 y los 70; dueño de una resistencia física inagotable y del famoso robo en el Juego 7 de 1965.',
  },
  {
    teamAbbr: 'BKN',
    rank: 1,
    playerKey: 'julius-erving',
    yearsWithTeam: '1973–1976',
    statsSummary: '28.2 PPG · 10.9 RPG · 5.2 APG · 2.3 SPG · 2.1 BPG',
    achievements: [
      '2× Campeón ABA (1974, 1976)',
      '3× ABA MVP consecutivos',
      '2× ABA Playoffs MVP',
      'Dorsal #32 retirado',
    ],
    bioSummary:
      'En apenas tres temporadas con New York Nets conquistó dos campeonatos ABA, tres premios MVP y convirtió a la franquicia en espectáculo nacional.',
  },
  {
    teamAbbr: 'BKN',
    rank: 2,
    playerKey: 'jason-kidd',
    yearsWithTeam: '2001–2008',
    statsSummary: '14.6 PPG · 9.1 APG · 7.2 RPG · 1.9 SPG',
    achievements: [
      '2× Finales NBA consecutivas (2002, 2003)',
      '5× All-Star con Nets',
      '2× All-NBA 1.º · 6× All-Defensive',
      'Líder histórico en asistencias y triples-dobles del club',
    ],
    bioSummary:
      'Transformó a New Jersey de equipo de lotería en bicampeón del Este, dirigiendo el mejor contraataque de comienzos del siglo XXI.',
  },
  {
    teamAbbr: 'BKN',
    rank: 3,
    playerKey: 'vince-carter',
    yearsWithTeam: '2004–2009',
    statsSummary: '23.6 PPG · 5.8 RPG · 4.7 APG',
    achievements: [
      '3× All-Star con Nets',
      '3.º máximo anotador histórico de la franquicia',
      'Dorsal #15 retirado (2025)',
    ],
    bioSummary:
      'Formó junto a Jason Kidd y Richard Jefferson una de las líneas exteriores más explosivas de los 2000, promediando más de 23 puntos por noche en cinco cursos.',
  },
  {
    teamAbbr: 'CHA',
    rank: 1,
    playerKey: 'kemba-walker',
    yearsWithTeam: '2011–2019',
    statsSummary: '19.8 PPG · 5.5 APG · 3.8 RPG · 1.3 SPG',
    achievements: [
      '4× All-Star con Hornets',
      'All-NBA 3.º (2019)',
      'Máximo anotador histórico del club (12.009 pts)',
      'Partido récord de 60 puntos (2018)',
    ],
    bioSummary:
      'Símbolo absoluto de la era moderna en Charlotte: corazón, liderazgo y dueño de los récords históricos de puntos y triples de la franquicia.',
  },
  {
    teamAbbr: 'CHA',
    rank: 2,
    playerKey: 'alonzo-mourning',
    yearsWithTeam: '1992–1995',
    statsSummary: '21.3 PPG · 10.1 RPG · 3.2 BPG',
    achievements: [
      '2× All-Star con Hornets',
      'All-Rookie 1.º (1993)',
      'Líder histórico de tapones de la franquicia (684)',
      'Primer triunfo de Playoffs del club (1993)',
    ],
    bioSummary:
      'Aportó intimidación defensiva instantánea desde su año novato y anotó el tiro ganador de la primera serie de Playoffs ganada por Charlotte.',
  },
  {
    teamAbbr: 'CHA',
    rank: 3,
    playerKey: 'larry-johnson',
    yearsWithTeam: '1991–1996',
    statsSummary: '19.6 PPG · 9.2 RPG · 4.1 APG',
    achievements: [
      'ROY 1992',
      '2× All-Star con Hornets',
      'All-NBA 2.º (1993)',
      'Ícono cultural de los Hornets de los 90',
    ],
    bioSummary:
      'Fuerza física descomunal y carisma que convirtieron a los Hornets noventosos en fenómeno de popularidad en toda la NBA.',
  },
  {
    teamAbbr: 'CHI',
    rank: 1,
    playerKey: 'michael-jordan',
    yearsWithTeam: '1984–1993, 1995–1998',
    statsSummary: '31.5 PPG · 6.3 RPG · 5.4 APG · 2.5 SPG',
    achievements: [
      '6× Campeón NBA (6-0 en Finales)',
      '6× Finals MVP · 5× MVP NBA',
      'DPOY 1988 · ROY 1985 · 10× Líder anotador',
      'Máximo anotador histórico de Bulls (29.277 pts)',
    ],
    bioSummary:
      'Considerado universalmente el mejor jugador de la historia del básquet; elevó a Chicago Bulls a leyenda global con dos three-peats impecables.',
  },
  {
    teamAbbr: 'CHI',
    rank: 2,
    playerKey: 'scottie-pippen',
    yearsWithTeam: '1987–1998, 2003–2004',
    statsSummary: '17.7 PPG · 6.7 RPG · 5.3 APG · 2.1 SPG',
    achievements: [
      '6× Campeón NBA',
      '7× All-Star · 7× All-NBA (3× 1.º)',
      '8× All-Defensive con Bulls',
      'All-Star Game MVP 1994',
    ],
    bioSummary:
      'El prototipo del alero defensivo y creador moderno; socio indispensable de Michael Jordan en los seis títulos y líder de los Bulls de 55 victorias en 1993-94.',
  },
  {
    teamAbbr: 'CHI',
    rank: 3,
    playerKey: 'derrick-rose',
    yearsWithTeam: '2008–2016',
    statsSummary: '19.7 PPG · 6.2 APG · 3.7 RPG',
    achievements: [
      'MVP NBA 2011 (más joven de la historia)',
      'ROY 2009 · 3× All-Star · All-NBA 1.º',
      'Líder de Chicago a 62 victorias y Finales del Este 2011',
      'Dorsal #1 retirado (2026)',
    ],
    bioSummary:
      'Nacido y criado en Chicago, devolvió la ilusión al United Center con una explosividad irrepetible que lo coronó MVP con apenas 22 años.',
  },
  {
    teamAbbr: 'CLE',
    rank: 1,
    playerKey: 'lebron-james',
    yearsWithTeam: '2003–2010, 2014–2018',
    statsSummary: '27.2 PPG · 7.3 RPG · 7.3 APG · 1.6 SPG',
    achievements: [
      'Campeón NBA y Finals MVP 2016 (remontada 3-1)',
      '2× MVP con Cavs (2009, 2010)',
      '5× Finales NBA con Cleveland · ROY 2004',
      'Líder histórico de Cavs en puntos, rebotes, asistencias y robos',
    ],
    bioSummary:
      'Cumplió la promesa de su vida en 2016 al romper 52 años de sequía deportiva en Cleveland derrotando a los Warriors de 73 victorias.',
  },
  {
    teamAbbr: 'CLE',
    rank: 2,
    playerKey: 'kyrie-irving',
    yearsWithTeam: '2011–2017',
    statsSummary: '21.6 PPG · 5.5 APG · 3.4 RPG',
    achievements: [
      'Campeón NBA 2016 ("The Shot" en el Juego 7)',
      'ROY 2012 · 4× All-Star con Cavs',
      'All-Star Game MVP 2014 · All-NBA 3.º (2015)',
    ],
    bioSummary:
      'Manejador virtuoso y anotador de sangre fría, autor de los 41 puntos en el Juego 5 y del triple decisivo en el Juego 7 de las Finales de 2016.',
  },
  {
    teamAbbr: 'CLE',
    rank: 3,
    playerKey: 'mark-price',
    yearsWithTeam: '1986–1995',
    statsSummary: '16.4 PPG · 7.2 APG · 2.6 RPG · 40.9% 3PT',
    achievements: [
      '4× All-Star · 4× All-NBA (1× 1.º en 1993)',
      'Miembro del club 50-40-90 (1989)',
      '2× Campeón del Concurso de Triples',
      'Dorsal #25 retirado',
    ],
    bioSummary:
      'Pionero del pick-and-roll moderno y la precisión perimetral; cerebro de los grandes Cavaliers de fines de los 80 y comienzos de los 90.',
  },
  {
    teamAbbr: 'DET',
    rank: 1,
    playerKey: 'isiah-thomas',
    yearsWithTeam: '1981–1994',
    statsSummary: '19.2 PPG · 9.3 APG · 3.6 RPG · 1.9 SPG',
    achievements: [
      '2× Campeón NBA (1989, 1990)',
      'Finals MVP 1990 · 2× All-Star Game MVP',
      '12× All-Star · 5× All-NBA (3× 1.º)',
      'Líder histórico de Pistons en puntos, asistencias y robos',
    ],
    bioSummary:
      'Alma, cerebro y líder indomable de los "Bad Boys"; capaz de anotar 25 puntos en un solo cuarto de Finales con un tobillo severamente lesionado.',
  },
  {
    teamAbbr: 'DET',
    rank: 2,
    playerKey: 'joe-dumars',
    yearsWithTeam: '1985–1999',
    statsSummary: '16.1 PPG · 4.5 APG · 2.2 RPG',
    achievements: [
      '2× Campeón NBA (1989, 1990) + 1 como GM (2004)',
      'Finals MVP 1989',
      '6× All-Star · 3× All-NBA · 5× All-Defensive (4× 1.º)',
    ],
    bioSummary:
      'Escolta de clase superior y mejor defensor exterior ante Michael Jordan; luego diseñó desde la gerencia el título inolvidable de 2004.',
  },
  {
    teamAbbr: 'DET',
    rank: 3,
    playerKey: 'ben-wallace',
    yearsWithTeam: '2000–2006, 2009–2012',
    statsSummary: '6.6 PPG · 11.1 RPG · 2.3 BPG · 1.4 SPG',
    achievements: [
      'Campeón NBA 2004',
      '4× DPOY (récord histórico compartido)',
      '4× All-Star · 5× All-NBA · 5× All-Defensive 1.º con Detroit',
    ],
    bioSummary:
      'Jugador no drafteado que se convirtió en la muralla defensiva de su era y en el rostro del campeonato obrero de "Goin’ to Work" en 2004.',
  },
  {
    teamAbbr: 'IND',
    rank: 1,
    playerKey: 'reggie-miller',
    yearsWithTeam: '1987–2005',
    statsSummary: '18.2 PPG · 3.0 RPG · 3.0 APG · 39.5% 3PT',
    achievements: [
      '18 temporadas exclusivas en Indiana',
      '5× All-Star · 3× All-NBA · Finales NBA 2000',
      'Máximo anotador histórico de Pacers (25.279 pts)',
      'Club 50-40-90 (1994)',
    ],
    bioSummary:
      'Ícono eterno de Indiana, asesino silencioso en los cierres de Playoffs y gran precursor del volumen triplero moderno.',
  },
  {
    teamAbbr: 'IND',
    rank: 2,
    playerKey: 'mel-daniels',
    yearsWithTeam: '1968–1974',
    statsSummary: '19.4 PPG · 16.0 RPG · 1.8 APG',
    achievements: [
      '3× Campeón ABA (1970, 1972, 1973)',
      '2× ABA MVP (1969, 1971)',
      '6× ABA All-Star con Pacers · Hall of Fame 2012',
    ],
    bioSummary:
      'Pilar interior de la dinastía más ganadora de la historia de la ABA y referente de la época de oro de Indiana en los años 70.',
  },
  {
    teamAbbr: 'IND',
    rank: 3,
    playerKey: 'paul-george',
    yearsWithTeam: '2010–2017',
    statsSummary: '18.1 PPG · 6.3 RPG · 3.2 APG · 1.7 SPG',
    achievements: [
      '4× All-Star con Pacers',
      'MIP 2013 · 3× All-NBA 3.º · 3× All-Defensive',
      '2× Finales del Este consecutivas (2013, 2014)',
    ],
    bioSummary:
      'Estrella bidireccional que lideró a Indiana a memorables batallas de siete juegos ante el Miami Heat de LeBron James.',
  },
  {
    teamAbbr: 'MIA',
    rank: 1,
    playerKey: 'dwyane-wade',
    yearsWithTeam: '2003–2016, 2018–2019',
    statsSummary: '22.7 PPG · 5.6 APG · 4.7 RPG · 1.6 SPG',
    achievements: [
      '3× Campeón NBA (2006, 2012, 2013)',
      'Finals MVP 2006 · Líder anotador 2009',
      '13× All-Star · 8× All-NBA · 3× All-Defensive',
      'Líder histórico del Heat en puntos, asistencias y robos',
    ],
    bioSummary:
      'Creador de "Wade County": llevó al Heat a su primer título en 2006 con una de las mejores Finales individuales de la historia y construyó la era del Big Three.',
  },
  {
    teamAbbr: 'MIA',
    rank: 2,
    playerKey: 'lebron-james',
    yearsWithTeam: '2010–2014',
    statsSummary: '26.9 PPG · 7.6 RPG · 6.7 APG · 54.3% TC',
    achievements: [
      '2× Campeón NBA y 2× Finals MVP (2012, 2013)',
      '2× MVP NBA con Miami (2012, 2013)',
      '4× Finales NBA consecutivas · 4× All-NBA 1.º · 4× All-Defensive',
    ],
    bioSummary:
      'Cuatro años de dominio estadístico y táctico absoluto en South Beach, alcanzando el pico de eficiencia de su carrera.',
  },
  {
    teamAbbr: 'MIA',
    rank: 3,
    playerKey: 'alonzo-mourning',
    yearsWithTeam: '1995–2002, 2005–2008',
    statsSummary: '16.0 PPG · 8.1 RPG · 2.7 BPG',
    achievements: [
      'Campeón NBA 2006',
      '2× DPOY (1999, 2000)',
      '5× All-Star · 2× All-NBA con Miami',
      'Líder histórico de tapones del Heat (1.625)',
    ],
    bioSummary:
      'Encarnación de la "Heat Culture" desde los años 90; superó un trasplante de riñón para volver y ser clave en el primer campeonato de 2006.',
  },
  {
    teamAbbr: 'MIL',
    rank: 1,
    playerKey: 'giannis-antetokounmpo',
    yearsWithTeam: '2013–Presente',
    statsSummary: '24.0 PPG · 9.9 RPG · 5.0 APG · 1.2 BPG',
    achievements: [
      'Campeón NBA y Finals MVP 2021 (50 pts en G6)',
      '2× MVP (2019, 2020) · DPOY 2020 · MIP 2017',
      '10× All-Star · 9× All-NBA (7× 1.º) · 5× All-Defensive',
      'Líder histórico de Bucks en puntos, rebotes, asistencias y tapones',
    ],
    bioSummary:
      'De proyecto adolescente a leyenda total de Wisconsin; devolvió el anillo a Milwaukee tras 50 años de espera con una exhibición histórica en Finales.',
  },
  {
    teamAbbr: 'MIL',
    rank: 2,
    playerKey: 'kareem-abdul-jabbar',
    yearsWithTeam: '1969–1975',
    statsSummary: '30.4 PPG · 15.3 RPG · 4.3 APG',
    achievements: [
      'Campeón NBA y Finals MVP 1971',
      '3× MVP con Bucks (1971, 1972, 1974)',
      'ROY 1970 · 6× All-Star · 4× All-NBA 1.º',
    ],
    bioSummary:
      'En apenas su segunda temporada condujo a una franquicia recién fundada al campeonato de 1971 con un dominio anotador imparable.',
  },
  {
    teamAbbr: 'MIL',
    rank: 3,
    playerKey: 'sidney-moncrief',
    yearsWithTeam: '1979–1989',
    statsSummary: '16.7 PPG · 5.0 RPG · 3.9 APG · 1.3 SPG',
    achievements: [
      'Primer bicampeón del DPOY (1983, 1984)',
      '5× All-Star consecutivos (1982–1986)',
      '5× All-NBA · 5× All-Defensive (4× 1.º)',
      'Hall of Fame 2019',
    ],
    bioSummary:
      'Estandarte de los grandes Bucks de los 80 de Don Nelson y uno de los mejores escoltas defensivos que haya pisado la liga.',
  },
  {
    teamAbbr: 'NYK',
    rank: 1,
    playerKey: 'patrick-ewing',
    yearsWithTeam: '1985–2000',
    statsSummary: '22.8 PPG · 10.4 RPG · 2.7 BPG',
    achievements: [
      '11× All-Star · 7× All-NBA · ROY 1986',
      '2× Finales NBA (1994, 1999)',
      'Líder histórico de Knicks en puntos (23.665), rebotes, robos y tapones',
    ],
    bioSummary:
      'Corazón del Madison Square Garden durante 15 años y dominador absoluto de casi todas las categorías estadísticas históricas de los Knicks.',
  },
  {
    teamAbbr: 'NYK',
    rank: 2,
    playerKey: 'walt-frazier',
    yearsWithTeam: '1967–1977',
    statsSummary: '19.3 PPG · 6.3 APG · 6.1 RPG · 2.0 SPG',
    achievements: [
      '2× Campeón NBA (1970, 1973)',
      '7× All-Star · 6× All-NBA (4× 1.º)',
      '7× All-Defensive 1.º consecutivos',
      '36 puntos y 19 asistencias en el Juego 7 de 1970',
    ],
    bioSummary:
      'Elegancia, defensa perimetral legendaria y temple supremo; firmó en el Juego 7 de 1970 una de las mejores actuaciones decisivas de todos los tiempos.',
  },
  {
    teamAbbr: 'NYK',
    rank: 3,
    playerKey: 'willis-reed',
    yearsWithTeam: '1964–1974',
    statsSummary: '18.7 PPG · 12.9 RPG · 1.8 APG',
    achievements: [
      '2× Campeón NBA y 2× Finals MVP (1970, 1973)',
      'MVP NBA 1970 · All-Star MVP 1970 · ROY 1965',
      '7× All-Star · 5× All-NBA',
    ],
    bioSummary:
      'Capitán inmortal que en 1970 conquistó MVP, All-Star MVP y Finals MVP el mismo año, protagonizando la salida rengueando más famosa del deporte.',
  },
  {
    teamAbbr: 'ORL',
    rank: 1,
    playerKey: 'dwight-howard',
    yearsWithTeam: '2004–2012',
    statsSummary: '18.4 PPG · 13.0 RPG · 2.2 BPG',
    achievements: [
      '3× DPOY consecutivos (2009–2011)',
      'Finales NBA 2009 · 6× All-Star · 5× All-NBA 1.º',
      'Líder histórico del Magic en puntos, rebotes y tapones',
      'Hall of Fame 2025',
    ],
    bioSummary:
      'Fuerza defensiva irrepetible que llevó a Orlando a las Finales de 2009 rodeado de tiradores y encabeza los libros históricos del club.',
  },
  {
    teamAbbr: 'ORL',
    rank: 2,
    playerKey: 'shaquille-oneal',
    yearsWithTeam: '1992–1996',
    statsSummary: '27.2 PPG · 12.5 RPG · 2.8 BPG · 58.1% TC',
    achievements: [
      'ROY 1993 · 4× All-Star con Orlando',
      'Finales NBA 1995 (eliminó a los Bulls de Jordan)',
      'Líder anotador NBA 1995 · Primer dorsal retirado por el Magic (#32)',
    ],
    bioSummary:
      'Puso a la joven franquicia de Orlando en el mapa mundial desde su primer día, destrozando tableros y liderando las Finales de 1995.',
  },
  {
    teamAbbr: 'ORL',
    rank: 3,
    playerKey: 'tracy-mcgrady',
    yearsWithTeam: '2000–2004',
    statsSummary: '28.1 PPG · 7.0 RPG · 5.2 APG · 1.5 SPG',
    achievements: [
      '2× Líder anotador NBA (2003, 2004)',
      'MIP 2001 · 4× All-Star · 2× All-NBA 1.º con Orlando',
      'Récord de franquicia con 62 puntos en un partido (2004)',
    ],
    bioSummary:
      'Cuatro temporadas de genialidad ofensiva pura en las que alcanzó uno de los techos anotadores más espectaculares de los años 2000.',
  },
  {
    teamAbbr: 'PHI',
    rank: 1,
    playerKey: 'julius-erving',
    yearsWithTeam: '1976–1987',
    statsSummary: '22.0 PPG · 6.7 RPG · 3.9 APG · 1.8 SPG · 1.5 BPG',
    achievements: [
      'Campeón NBA 1983',
      'MVP NBA 1981 · 2× All-Star Game MVP',
      '11× All-Star · 7× All-NBA (5× 1.º) con Sixers',
    ],
    bioSummary:
      'Símbolo de estilo, liderazgo y juego sobre el aro; llevó a Filadelfia a cuatro Finales NBA y coronó su legado con el anillo de 1983.',
  },
  {
    teamAbbr: 'PHI',
    rank: 2,
    playerKey: 'allen-iverson',
    yearsWithTeam: '1996–2006, 2009–2010',
    statsSummary: '27.6 PPG · 6.1 APG · 3.9 RPG · 2.3 SPG',
    achievements: [
      'MVP NBA 2001 · Finales NBA 2001',
      'ROY 1997 · 4× Líder anotador NBA',
      '8× All-Star · 7× All-NBA con Sixers',
    ],
    bioSummary:
      'Ícono cultural irrepetible que jugó cada posesión como si fuera la última, ganando el MVP 2001 y robándole el Juego 1 a los invictos Lakers de Shaq y Kobe.',
  },
  {
    teamAbbr: 'PHI',
    rank: 3,
    playerKey: 'wilt-chamberlain',
    yearsWithTeam: '1965–1968',
    statsSummary: '27.6 PPG · 23.9 RPG · 6.8 APG',
    achievements: [
      'Campeón NBA 1967 (68-13)',
      '3× MVP consecutivos con Sixers (1966–1968)',
      'Líder en asistencias de la NBA (1968)',
      '3× All-NBA 1.º',
    ],
    bioSummary:
      'En su regreso a Filadelfia evolucionó hacia un pívot total y pasador, liderando uno de los mejores equipos campeones de la historia en 1967.',
  },
  {
    teamAbbr: 'TOR',
    rank: 1,
    playerKey: 'kyle-lowry',
    yearsWithTeam: '2012–2021',
    statsSummary: '17.5 PPG · 7.1 APG · 4.9 RPG · 1.5 SPG',
    achievements: [
      'Campeón NBA 2019',
      '6× All-Star consecutivos con Raptors',
      'All-NBA 3.º (2016)',
      'Líder histórico de Toronto en asistencias, robos y triples',
    ],
    bioSummary:
      'Reconocido por la afición canadiense como el "GROAT" (Greatest Raptor of All Time); corazón competitivo y capitán del anillo de 2019.',
  },
  {
    teamAbbr: 'TOR',
    rank: 2,
    playerKey: 'kawhi-leonard',
    yearsWithTeam: '2018–2019',
    statsSummary: '26.6 PPG · 7.3 RPG · 3.3 APG · 30.5 PPG en Playoffs',
    achievements: [
      'Campeón NBA y Finals MVP 2019',
      'All-Star · All-NBA 2.º · All-Defensive 2.º',
      'Autor del primer buzzer-beater en un Juego 7 (vs PHI)',
    ],
    bioSummary:
      'Una sola temporada bastó para escribir la página más gloriosa de Toronto con una de las corridas de Playoffs individuales más dominantes de la historia.',
  },
  {
    teamAbbr: 'TOR',
    rank: 3,
    playerKey: 'vince-carter',
    yearsWithTeam: '1998–2004',
    statsSummary: '23.4 PPG · 5.2 RPG · 3.9 APG',
    achievements: [
      'ROY 1999 · 5× All-Star con Toronto',
      '2× All-NBA (2000, 2001) · Campeón de Volcadas 2000',
      'Primer dorsal retirado por los Raptors (#15)',
    ],
    bioSummary:
      'El fenómeno "Vinsanity" puso al básquet canadiense en el centro del mundo e inspiró a toda la generación de jugadores NBA nacidos en Canadá.',
  },
  {
    teamAbbr: 'WAS',
    rank: 1,
    playerKey: 'wes-unseld',
    yearsWithTeam: '1968–1981',
    statsSummary: '10.8 PPG · 14.0 RPG · 3.9 APG',
    achievements: [
      'Campeón NBA y Finals MVP 1978',
      'MVP y ROY en el mismo año (1969)',
      '4× Finales NBA · 5× All-Star',
      'Líder histórico de la franquicia en partidos y rebotes',
    ],
    bioSummary:
      'Piedra angular de la época dorada de los Bullets en los 70; maestro de las cortinas sólidas y el pase largo de contraataque tras el rebote.',
  },
  {
    teamAbbr: 'WAS',
    rank: 2,
    playerKey: 'elvin-hayes',
    yearsWithTeam: '1972–1981',
    statsSummary: '21.3 PPG · 12.7 RPG · 2.4 BPG',
    achievements: [
      'Campeón NBA 1978 · 3× Finales NBA',
      '8× All-Star consecutivos · 6× All-NBA (3× 1.º)',
      'Máximo anotador y taponador histórico de la franquicia',
    ],
    bioSummary:
      'El motor anotador y reboteador que complementó a Unseld para llevar a Washington a tres Finales NBA y al título de 1978.',
  },
  {
    teamAbbr: 'WAS',
    rank: 3,
    playerKey: 'john-wall',
    yearsWithTeam: '2010–2020',
    statsSummary: '19.0 PPG · 9.2 APG · 4.3 RPG · 1.7 SPG',
    achievements: [
      '5× All-Star consecutivos (2014–2018)',
      'All-NBA 3.º (2017) · All-Defensive 2.º (2015)',
      'Líder histórico de Wizards en asistencias (5.282) y robos (976)',
    ],
    bioSummary:
      'Base eléctrico de velocidad supersónica que lideró el regreso competitivo de Washington en la década de 2010.',
  },
  {
    teamAbbr: 'DAL',
    rank: 1,
    playerKey: 'dirk-nowitzki',
    yearsWithTeam: '1998–2019',
    statsSummary: '20.7 PPG · 7.5 RPG · 2.4 APG · 38.0% 3PT',
    achievements: [
      'Campeón NBA y Finals MVP 2011',
      'MVP NBA 2007 · 14× All-Star · 12× All-NBA',
      '21 temporadas en un solo club (récord compartido)',
      'Líder histórico de Mavs en puntos (31.560) y rebotes',
    ],
    bioSummary:
      'Revolucionó la posición de ala-pívot con su tiro en suspensión a una pierna y lideró en 2011 uno de los campeonatos más admirados de la historia.',
  },
  {
    teamAbbr: 'DAL',
    rank: 2,
    playerKey: 'luka-doncic',
    yearsWithTeam: '2018–2025',
    statsSummary: '28.6 PPG · 8.7 RPG · 8.3 APG',
    achievements: [
      '5× All-NBA 1.º consecutivos con Dallas (2020–2024)',
      'ROY 2019 · Campeón anotador NBA 2024',
      'Finales NBA 2024 · Partido récord de 73 puntos (2024)',
    ],
    bioSummary:
      'Prodigio esloveno que heredó la antorcha de Dirk, rompió récords de triples-dobles del club y condujo a los Mavs a las Finales de 2024.',
  },
  {
    teamAbbr: 'DAL',
    rank: 3,
    playerKey: 'jason-kidd',
    yearsWithTeam: '1994–1996, 2008–2012',
    statsSummary: '10.5 PPG · 8.4 APG · 5.5 RPG · 1.9 SPG',
    achievements: [
      'Campeón NBA 2011',
      'Co-ROY 1995 · 2× All-Star con Dallas',
      '2.º en asistencias y robos históricos de Mavericks',
    ],
    bioSummary:
      'Inició su carrera NBA en Dallas y regresó como veterano sabio para dirigir la defensa y el ataque del anillo inolvidable de 2011.',
  },
  {
    teamAbbr: 'DEN',
    rank: 1,
    playerKey: 'nikola-jokic',
    yearsWithTeam: '2015–Presente',
    statsSummary: '21.8 PPG · 10.9 RPG · 7.2 APG · 56.0% TC',
    achievements: [
      'Campeón NBA y Finals MVP 2023',
      '3× MVP NBA (2021, 2022, 2024)',
      '8× All-Star · 8× All-NBA (6× 1.º)',
      'Líder histórico en triples-dobles para un pívot',
    ],
    bioSummary:
      'Seleccionado en el pick #41, se convirtió en uno de los mejores pasadores y mentes tácticas de la historia, dándole a Denver su primer campeonato.',
  },
  {
    teamAbbr: 'DEN',
    rank: 2,
    playerKey: 'alex-english',
    yearsWithTeam: '1980–1990',
    statsSummary: '25.9 PPG · 5.6 RPG · 4.4 APG',
    achievements: [
      '8× All-Star consecutivos · 3× All-NBA 2.º',
      'Líder anotador NBA 1983 y máximo anotador total de los años 80',
      'Máximo anotador histórico de Nuggets (21.645 pts)',
    ],
    bioSummary:
      'Anotador sedoso e infalible que lideró las frenéticas ofensivas de Doug Moe y marcó una era en la altura de Denver.',
  },
  {
    teamAbbr: 'DEN',
    rank: 3,
    playerKey: 'carmelo-anthony',
    yearsWithTeam: '2003–2011',
    statsSummary: '24.8 PPG · 6.3 RPG · 3.1 APG',
    achievements: [
      '4× All-Star · 4× All-NBA con Denver',
      'Finales del Oeste 2009 · 7 Playoffs consecutivos',
      'Hall of Fame 2025',
    ],
    bioSummary:
      'Resucitó la relevancia competitiva de los Nuggets desde su temporada de novato, clasificándolos a postemporada en cada campaña completa.',
  },
  {
    teamAbbr: 'GSW',
    rank: 1,
    playerKey: 'stephen-curry',
    yearsWithTeam: '2009–Presente',
    statsSummary: '24.8 PPG · 6.4 APG · 4.7 RPG · 42.3% 3PT',
    achievements: [
      '4× Campeón NBA (2015, 2017, 2018, 2022) · Finals MVP 2022',
      '2× MVP (2016 único unánime) · 12× All-Star · 11× All-NBA',
      'Líder histórico NBA en triples y máximo anotador de Warriors',
    ],
    bioSummary:
      'El mejor tirador de todos los tiempos: cambió las reglas tácticas del básquet mundial y convirtió a Golden State en dinastía global.',
  },
  {
    teamAbbr: 'GSW',
    rank: 2,
    playerKey: 'wilt-chamberlain',
    yearsWithTeam: '1959–1965',
    statsSummary: '41.5 PPG · 25.1 RPG · 3.0 APG',
    achievements: [
      'MVP y ROY 1960 · 6× All-Star · 6× All-NBA con Warriors',
      'Temporada de 50.4 PPG (1961-62)',
      'Partido de 100 puntos (1962) y 55 rebotes (1960)',
    ],
    bioSummary:
      'Durante sus años en Philadelphia y San Francisco registró estadísticas individuales que todavía parecen de ciencia ficción.',
  },
  {
    teamAbbr: 'GSW',
    rank: 3,
    playerKey: 'rick-barry',
    yearsWithTeam: '1965–1967, 1972–1978',
    statsSummary: '25.6 PPG · 7.3 RPG · 5.1 APG · 89.3% TL',
    achievements: [
      'Campeón NBA y Finals MVP 1975',
      'ROY 1966 · 8× All-Star · 5× All-NBA 1.º con Warriors',
      'Líder anotador 1967 y líder en robos 1975',
    ],
    bioSummary:
      'Alero implacable famoso por sus tiros libres de cuchara; encabezó en 1975 una de las mayores sorpresas de la historia barriendo 4-0 a Washington.',
  },
  {
    teamAbbr: 'HOU',
    rank: 1,
    playerKey: 'hakeem-olajuwon',
    yearsWithTeam: '1984–2001',
    statsSummary: '22.5 PPG · 11.4 RPG · 3.2 BPG · 1.8 SPG',
    achievements: [
      '2× Campeón NBA y 2× Finals MVP (1994, 1995)',
      'MVP 1994 · 2× DPOY (1993, 1994)',
      '12× All-Star · 12× All-NBA · Líder histórico NBA en tapones (3.830)',
    ],
    bioSummary:
      'Dueño del juego de pies más elegante ("Dream Shake") y único jugador en ganar MVP, DPOY y Finals MVP en una misma campaña (1993-94).',
  },
  {
    teamAbbr: 'HOU',
    rank: 2,
    playerKey: 'james-harden',
    yearsWithTeam: '2012–2021',
    statsSummary: '29.6 PPG · 7.7 APG · 6.0 RPG · 1.8 SPG',
    achievements: [
      'MVP NBA 2018 · 3× Líder anotador consecutivo (2018–2020)',
      '8× All-Star · 6× All-NBA 1.º con Houston',
      'Líder histórico de Rockets en asistencias y triples',
    ],
    bioSummary:
      'Construyó uno de los tramos ofensivos más prolíficos de la era moderna (36.1 PPG en 2018-19) y llevó a Houston al límite contra los Warriors de Durant.',
  },
  {
    teamAbbr: 'HOU',
    rank: 3,
    playerKey: 'moses-malone',
    yearsWithTeam: '1976–1982',
    statsSummary: '24.0 PPG · 15.0 RPG · 1.6 BPG',
    achievements: [
      '2× MVP NBA con Rockets (1979, 1982)',
      '5× All-Star · 4× All-NBA con Houston',
      'Finales NBA 1981 · 3× Líder reboteador NBA con Rockets',
    ],
    bioSummary:
      'Bestia incansable del rebote ofensivo que ganó dos premios MVP en Houston y arrastró a unos Rockets de 40-42 hasta las Finales de 1981.',
  },
  {
    teamAbbr: 'LAC',
    rank: 1,
    playerKey: 'chris-paul',
    yearsWithTeam: '2011–2017',
    statsSummary: '18.8 PPG · 9.8 APG · 4.2 RPG · 2.2 SPG',
    achievements: [
      '5× All-Star · 5× All-NBA (3× 1.º) · 6× All-Defensive 1.º con LAC',
      'All-Star Game MVP 2013',
      'Líder histórico de Clippers en asistencias (4.023) y robos (902)',
    ],
    bioSummary:
      'Cambió la cultura perdedora de la franquicia desde el primer día, instalando a los Clippers de "Lob City" en la élite del Oeste durante seis años.',
  },
  {
    teamAbbr: 'LAC',
    rank: 2,
    playerKey: 'blake-griffin',
    yearsWithTeam: '2010–2018',
    statsSummary: '21.6 PPG · 9.3 RPG · 4.2 APG',
    achievements: [
      'ROY 2011 (unánime) · 5× All-Star · 4× All-NBA con LAC',
      'Campeón de Volcadas 2011',
      '2.º máximo anotador y reboteador histórico del club',
    ],
    bioSummary:
      'Sus volcadas electrificaron Los Ángeles y transformaron a los Clippers en uno de los espectáculos más seguidos de la NBA.',
  },
  {
    teamAbbr: 'LAC',
    rank: 3,
    playerKey: 'kawhi-leonard',
    yearsWithTeam: '2019–Presente',
    statsSummary: '24.4 PPG · 6.4 RPG · 4.1 APG · 1.7 SPG',
    achievements: [
      '4× All-Star · 4× All-NBA (1× 1.º) · 2× All-Defensive con LAC',
      'All-Star Game MVP 2020',
      'Lideró las primeras Finales del Oeste en la historia del club (2021)',
    ],
    bioSummary:
      'Aportó jerarquía de superestrella campeona y condujo a la franquicia a romper en 2021 la maldición histórica de las Semifinales de Conferencia.',
  },
  {
    teamAbbr: 'LAL',
    rank: 1,
    playerKey: 'magic-johnson',
    yearsWithTeam: '1979–1991, 1996',
    statsSummary: '19.5 PPG · 11.2 APG · 7.2 RPG · 1.9 SPG',
    achievements: [
      '5× Campeón NBA · 3× Finals MVP · 3× MVP NBA',
      '12× All-Star · 9× All-NBA 1.º · 9 Finales NBA',
      'Récord histórico NBA de asistencias por partido (11.19 APG)',
    ],
    bioSummary:
      'El mejor base de todos los tiempos y sonrisa del "Showtime"; llegó a nueve Finales en trece temporadas y ganó el Finals MVP con 20 años.',
  },
  {
    teamAbbr: 'LAL',
    rank: 2,
    playerKey: 'kobe-bryant',
    yearsWithTeam: '1996–2016',
    statsSummary: '25.0 PPG · 5.2 RPG · 4.7 APG · 1.4 SPG',
    achievements: [
      '5× Campeón NBA · 2× Finals MVP · MVP 2008',
      '18× All-Star · 15× All-NBA · 12× All-Defensive',
      'Máximo anotador histórico de Lakers (33.643 pts) · 81 pts en un juego',
    ],
    bioSummary:
      'Veinte temporadas de devoción absoluta bajo la "Mamba Mentality", dejando cinco anillos, dos dorsales retirados (#8 y #24) y un legado eterno.',
  },
  {
    teamAbbr: 'LAL',
    rank: 3,
    playerKey: 'kareem-abdul-jabbar',
    yearsWithTeam: '1975–1989',
    statsSummary: '22.1 PPG · 9.4 RPG · 3.3 APG · 2.5 BPG',
    achievements: [
      '5× Campeón NBA con Lakers · Finals MVP 1985',
      '3× MVP con LA (1976, 1977, 1980)',
      '13× All-Star · 10× All-NBA con Lakers',
    ],
    bioSummary:
      'Con el tiro más imparable del básquet —el skyhook— lideró el ataque de Los Ángeles durante 14 años y ganó el Finals MVP con 38 años.',
  },
  {
    teamAbbr: 'MEM',
    rank: 1,
    playerKey: 'marc-gasol',
    yearsWithTeam: '2008–2019',
    statsSummary: '15.2 PPG · 7.7 RPG · 3.4 APG · 1.5 BPG',
    achievements: [
      'DPOY 2013 · 3× All-Star · All-NBA 1.º (2015)',
      'Finales del Oeste 2013',
      'Líder histórico de Grizzlies en rebotes y tapones · Dorsal #33 retirado',
    ],
    bioSummary:
      'Cerebro defensivo y pasador interior de la era "Grit and Grind", pilar de la mejor etapa competitiva en la historia de Memphis.',
  },
  {
    teamAbbr: 'MEM',
    rank: 2,
    playerKey: 'zach-randolph',
    yearsWithTeam: '2009–2017',
    statsSummary: '16.8 PPG · 10.2 RPG · 2.0 APG',
    achievements: [
      '2× All-Star · All-NBA 3.º (2011)',
      'Líder de la histórica eliminación #8 sobre #1 a Spurs (2011)',
      'Primer dorsal retirado por Memphis (#50)',
    ],
    bioSummary:
      'Símbolo espiritual del "Grit and Grind": dureza física, rebotes imposibles y conexión inquebrantable con la ciudad de Memphis.',
  },
  {
    teamAbbr: 'MEM',
    rank: 3,
    playerKey: 'mike-conley',
    yearsWithTeam: '2007–2019',
    statsSummary: '14.9 PPG · 5.7 APG · 3.0 RPG · 1.5 SPG',
    achievements: [
      'All-Defensive 2.º (2013) · 3× Sportsmanship Award',
      'Líder histórico de Memphis en partidos, puntos, asistencias, robos y triples',
    ],
    bioSummary:
      'Director de orquesta incansable durante doce temporadas; dueño de casi todos los récords acumulados de la franquicia.',
  },
  {
    teamAbbr: 'MIN',
    rank: 1,
    playerKey: 'kevin-garnett',
    yearsWithTeam: '1995–2007, 2015–2016',
    statsSummary: '19.8 PPG · 11.0 RPG · 4.3 APG · 1.6 BPG · 1.4 SPG',
    achievements: [
      'MVP NBA 2004 · Finales del Oeste 2004',
      '10× All-Star · 8× All-NBA · 8× All-Defensive con Wolves',
      'Líder histórico de Minnesota en puntos, rebotes, asistencias, robos y tapones',
    ],
    bioSummary:
      '"The Big Ticket" sostuvo a Minnesota durante más de una década con intensidad feroz y encabeza las cinco principales tablas estadísticas del club.',
  },
  {
    teamAbbr: 'MIN',
    rank: 2,
    playerKey: 'anthony-edwards',
    yearsWithTeam: '2020–Presente',
    statsSummary: '24.6 PPG · 5.4 RPG · 4.3 APG · 1.3 SPG',
    achievements: [
      '4× All-Star consecutivos · All-Star Game MVP 2026',
      '2× All-NBA 2.º (2024, 2025)',
      'Líder de Minnesota de regreso a Finales del Oeste',
    ],
    bioSummary:
      'Estrella generacional y rostro carismático del resurgir de los Timberwolves en la década de 2020.',
  },
  {
    teamAbbr: 'MIN',
    rank: 3,
    playerKey: 'karl-anthony-towns',
    yearsWithTeam: '2015–2024',
    statsSummary: '22.9 PPG · 10.8 RPG · 3.2 APG · 39.8% 3PT',
    achievements: [
      'ROY 2016 (unánime) · 4× All-Star · 2× All-NBA 3.º con Wolves',
      'Campeón del Concurso de Triples 2022',
      '2.º máximo anotador y reboteador histórico de Minnesota',
    ],
    bioSummary:
      'Uno de los mejores pívots tiradores de la historia NBA; dejó nueve temporadas estelares y el regreso de los Wolves a Finales de Conferencia en 2024.',
  },
  {
    teamAbbr: 'NOP',
    rank: 1,
    playerKey: 'chris-paul',
    yearsWithTeam: '2005–2011',
    statsSummary: '18.7 PPG · 9.9 APG · 4.6 RPG · 2.4 SPG',
    achievements: [
      'ROY 2006 · 4× All-Star · 3× All-NBA (1× 1.º) con NOLA',
      '3× All-Defensive · 2× Líder asistencias · 3× Líder robos',
      'Líder histórico del club en asistencias y robos',
    ],
    bioSummary:
      'Llevó a Nueva Orleans a su mejor campaña histórica (56 victorias en 2007-08) y terminó segundo en la votación al MVP con apenas 22 años.',
  },
  {
    teamAbbr: 'NOP',
    rank: 2,
    playerKey: 'anthony-davis',
    yearsWithTeam: '2012–2019',
    statsSummary: '23.7 PPG · 10.5 RPG · 2.4 BPG · 1.4 SPG',
    achievements: [
      '6× All-Star · 3× All-NBA 1.º · 3× All-Defensive con Pelicans',
      '3× Líder en tapones NBA · All-Star MVP 2017 (52 pts)',
      'Líder histórico del club en puntos, rebotes y tapones',
    ],
    bioSummary:
      'Prodigio interior bidireccional que dominó todas las marcas acumuladas de anotación, rebotes y tapones durante sus siete años en Luisiana.',
  },
  {
    teamAbbr: 'NOP',
    rank: 3,
    playerKey: 'zion-williamson',
    yearsWithTeam: '2019–Presente',
    statsSummary: '24.6 PPG · 6.6 RPG · 4.3 APG · 58.9% TC',
    achievements: [
      '2× All-Star (2021, 2023)',
      'All-Rookie 1.º (2020)',
      'Mayor promedio anotador histórico de la franquicia',
    ],
    bioSummary:
      'Potencia física única en la pintura, capaz de anotar con eficiencias históricas cada vez que está sano en cancha.',
  },
  {
    teamAbbr: 'OKC',
    rank: 1,
    playerKey: 'shai-gilgeous-alexander',
    yearsWithTeam: '2019–Presente',
    statsSummary: '27.8 PPG · 5.5 APG · 5.1 RPG · 1.6 SPG',
    achievements: [
      'Campeón NBA y Finals MVP 2025',
      '2× MVP NBA consecutivos (2025, 2026)',
      '4× All-NBA 1.º · 4× All-Star · Clutch POY 2026',
    ],
    bioSummary:
      'Llevó el primer campeonato a Oklahoma City en 2025 y encadenó dos premios MVP consecutivos con un dominio quirúrgico de media distancia y penetración.',
  },
  {
    teamAbbr: 'OKC',
    rank: 2,
    playerKey: 'russell-westbrook',
    yearsWithTeam: '2008–2019',
    statsSummary: '23.0 PPG · 8.4 APG · 7.0 RPG · 1.8 SPG',
    achievements: [
      'MVP NBA 2017 · 3 temporadas promediando triple-doble con OKC',
      '8× All-Star · 8× All-NBA · 2× All-Star Game MVP con OKC',
      'Líder histórico de la franquicia en puntos (18.859) y asistencias',
    ],
    bioSummary:
      'Símbolo de lealtad y furia competitiva en Oklahoma City; rompió la mítica barrera del triple-doble promedio de Oscar Robertson en 2017.',
  },
  {
    teamAbbr: 'OKC',
    rank: 3,
    playerKey: 'kevin-durant',
    yearsWithTeam: '2007–2016',
    statsSummary: '27.4 PPG · 7.0 RPG · 3.7 APG',
    achievements: [
      'MVP NBA 2014 · ROY 2008 (Seattle)',
      '4× Líder anotador NBA · 7× All-Star · 5× All-NBA 1.º con OKC',
      'Finales NBA 2012',
    ],
    bioSummary:
      'Anotador generacional que guio la transición de Seattle a Oklahoma City y puso a los Thunder entre las potencias de la NBA desde su juventud.',
  },
  {
    teamAbbr: 'PHX',
    rank: 1,
    playerKey: 'steve-nash',
    yearsWithTeam: '1996–1998, 2004–2012',
    statsSummary: '14.4 PPG · 9.4 APG · 3.1 RPG · 43.5% 3PT',
    achievements: [
      '2× MVP NBA consecutivos (2005, 2006)',
      '6× All-Star · 5× All-NBA (3× 1.º) con Phoenix',
      '5× Líder en asistencias NBA · 4× Club 50-40-90',
      'Líder histórico de asistencias de los Suns',
    ],
    bioSummary:
      'Director genial del revolucionario ataque "Seven Seconds or Less" que anticipó el ritmo y el espaciado del básquet moderno.',
  },
  {
    teamAbbr: 'PHX',
    rank: 2,
    playerKey: 'devin-booker',
    yearsWithTeam: '2015–Presente',
    statsSummary: '24.6 PPG · 5.2 APG · 4.0 RPG',
    achievements: [
      'Máximo anotador histórico de Phoenix Suns',
      '5× All-Star · 2× All-NBA (1× 1.º en 2022)',
      'Finales NBA 2021 · Partido de 70 puntos con 20 años',
    ],
    bioSummary:
      'Fiel a Phoenix desde el día uno; rompió el récord histórico de puntos de Walter Davis y devolvió al equipo a unas Finales NBA después de 28 años.',
  },
  {
    teamAbbr: 'PHX',
    rank: 3,
    playerKey: 'charles-barkley',
    yearsWithTeam: '1992–1996',
    statsSummary: '23.4 PPG · 11.5 RPG · 4.4 APG',
    achievements: [
      'MVP NBA 1993',
      'Finales NBA 1993 (62-20 en temporada regular)',
      '4× All-Star · 4× All-NBA (1× 1.º) con Phoenix',
    ],
    bioSummary:
      'En su primera temporada en el desierto ganó el MVP y llevó a los Suns a unas Finales épicas frente a los Bulls de Michael Jordan.',
  },
  {
    teamAbbr: 'POR',
    rank: 1,
    playerKey: 'clyde-drexler',
    yearsWithTeam: '1983–1995',
    statsSummary: '20.8 PPG · 6.2 RPG · 5.7 APG · 2.1 SPG',
    achievements: [
      '2× Finales NBA (1990, 1992)',
      '8× All-Star · 4× All-NBA (1× 1.º en 1992) con Blazers',
      'Líder histórico de Portland en partidos, rebotes y robos',
    ],
    bioSummary:
      '"Clyde The Glide" lideró la época más sostenida de competitividad en la historia de Portland, rozando el anillo dos veces a inicios de los 90.',
  },
  {
    teamAbbr: 'POR',
    rank: 2,
    playerKey: 'damian-lillard',
    yearsWithTeam: '2012–2023',
    statsSummary: '25.2 PPG · 6.7 APG · 4.2 RPG',
    achievements: [
      'ROY 2013 (unánime) · 7× All-Star · 7× All-NBA (1× 1.º) con Portland',
      'Máximo anotador (19.376 pts) y triplero histórico de Blazers',
      'Dos tiros ganadores de serie sobre la chicharra (2014 y 2019)',
    ],
    bioSummary:
      'Dueño de "Dame Time": fidelidad a Rip City durante once temporadas, noches de 71 puntos y algunos de los triples más icónicos de Playoffs.',
  },
  {
    teamAbbr: 'POR',
    rank: 3,
    playerKey: 'bill-walton',
    yearsWithTeam: '1974–1978',
    statsSummary: '17.1 PPG · 13.5 RPG · 4.4 APG · 2.6 BPG',
    achievements: [
      'Campeón NBA y Finals MVP 1977 (único título del club)',
      'MVP NBA 1978 · 2× All-Star · 2× All-Defensive 1.º',
      'Líder en rebotes y tapones NBA (1977)',
    ],
    bioSummary:
      'Antes de que las lesiones frenaran su pico, jugó un básquet colectivo y defensivo cercano a la perfección para desatar la "Blazermania" en 1977.',
  },
  {
    teamAbbr: 'SAC',
    rank: 1,
    playerKey: 'oscar-robertson',
    yearsWithTeam: '1960–1970',
    statsSummary: '29.3 PPG · 10.3 APG · 8.5 RPG',
    achievements: [
      'MVP NBA 1964 · ROY 1961 · 3× All-Star Game MVP',
      '10× All-Star · 9× All-NBA 1.º con Royals',
      'Primer jugador en promediar un triple-doble (1961-62)',
      'Líder histórico de la franquicia en puntos y asistencias',
    ],
    bioSummary:
      '"The Big O" estableció el estándar histórico del base todoterreno durante diez temporadas colosales con los Cincinnati Royals.',
  },
  {
    teamAbbr: 'SAC',
    rank: 2,
    playerKey: 'chris-webber',
    yearsWithTeam: '1998–2005',
    statsSummary: '23.5 PPG · 10.6 RPG · 4.8 APG · 1.5 BPG',
    achievements: [
      '4× All-Star · 5× All-NBA (1× 1.º en 2001) con Kings',
      'Líder de los 61 triunfos y Finales del Oeste 2002',
      'Hall of Fame 2021 · Dorsal #4 retirado',
    ],
    bioSummary:
      'Corazón y talento del inolvidable "Greatest Show on Court" que enamoró a toda la NBA y tuvo contra las cuerdas a los Lakers tricampeones.',
  },
  {
    teamAbbr: 'SAC',
    rank: 3,
    playerKey: 'mitch-richmond',
    yearsWithTeam: '1991–1998',
    statsSummary: '23.3 PPG · 3.7 RPG · 4.1 APG · 40.4% 3PT',
    achievements: [
      '6× All-Star consecutivos con Sacramento',
      'All-Star Game MVP 1995 · 5× All-NBA (3× 2.º)',
      'Dorsal #2 retirado · Hall of Fame 2014',
    ],
    bioSummary:
      'Sostuvo el orgullo de Sacramento durante años difíciles siendo uno de los escoltas más completos y difíciles de defender de los años 90.',
  },
  {
    teamAbbr: 'SAS',
    rank: 1,
    playerKey: 'tim-duncan',
    yearsWithTeam: '1997–2016',
    statsSummary: '19.0 PPG · 10.8 RPG · 3.0 APG · 2.2 BPG',
    achievements: [
      '5× Campeón NBA · 3× Finals MVP · 2× MVP NBA',
      '15× All-Star · 15× All-NBA · 15× All-Defensive (récord NBA)',
      'Líder histórico de Spurs en puntos, rebotes y tapones',
    ],
    bioSummary:
      'El mejor ala-pívot de la historia y cimiento absoluto de veinte años de excelencia ininterrumpida en San Antonio.',
  },
  {
    teamAbbr: 'SAS',
    rank: 2,
    playerKey: 'david-robinson',
    yearsWithTeam: '1989–2003',
    statsSummary: '21.1 PPG · 10.6 RPG · 3.0 BPG · 1.4 SPG',
    achievements: [
      '2× Campeón NBA (1999, 2003) · MVP 1995 · DPOY 1992 · ROY 1990',
      '10× All-Star · 10× All-NBA · 8× All-Defensive',
      'Cuádruple-doble y partido de 71 puntos (1994)',
    ],
    bioSummary:
      '"El Almirante" instauró la cultura de humildad y disciplina de los Spurs y formó las "Twin Towers" que ganaron el primer título del club.',
  },
  {
    teamAbbr: 'SAS',
    rank: 3,
    playerKey: 'manu-ginobili',
    yearsWithTeam: '2002–2018',
    statsSummary: '13.3 PPG · 3.8 APG · 3.5 RPG · 1.3 SPG',
    achievements: [
      '4× Campeón NBA (2003, 2005, 2007, 2014)',
      '6MOY 2008 · 2× All-Star · 2× All-NBA 3.º · Hall of Fame 2022',
      'Mayor porcentaje histórico de victorias NBA entre jugadores con 1.000+ partidos (72.1%)',
    ],
    bioSummary:
      'Genio creativo que sacrificó titularidad y estadísticas por el bien colectivo; popularizó el eurostep y lideró la magia del Big Three.',
  },
  {
    teamAbbr: 'UTA',
    rank: 1,
    playerKey: 'karl-malone',
    yearsWithTeam: '1985–2003',
    statsSummary: '25.4 PPG · 10.2 RPG · 3.5 APG · 1.4 SPG',
    achievements: [
      '2× MVP NBA (1997, 1999) · 2× Finales NBA',
      '14× All-Star · 11× All-NBA 1.º consecutivos · 4× All-Defensive',
      'Máximo anotador histórico de Utah (36.374 pts)',
    ],
    bioSummary:
      '"The Mailman" encadenó 18 años de durabilidad sobrehumana y dominio en el pick-and-roll, terminando su carrera en el podio histórico de anotación NBA.',
  },
  {
    teamAbbr: 'UTA',
    rank: 2,
    playerKey: 'john-stockton',
    yearsWithTeam: '1984–2003',
    statsSummary: '13.1 PPG · 10.5 APG · 2.2 SPG · 51.5% TC',
    achievements: [
      'Líder histórico absoluto NBA en asistencias (15.806) y robos (3.265)',
      '10× All-Star · 11× All-NBA · 5× All-Defensive · 9× Líder asistencias al hilo',
      '19 temporadas exclusivas en Utah · 2× Finales NBA',
    ],
    bioSummary:
      'Precisión quirúrgica, dureza silenciosa y dos récords históricos de la NBA considerados prácticamente inalcanzables.',
  },
  {
    teamAbbr: 'UTA',
    rank: 3,
    playerKey: 'pete-maravich',
    yearsWithTeam: '1974–1980',
    statsSummary: '25.2 PPG · 5.6 APG · 4.3 RPG',
    achievements: [
      'Líder anotador NBA 1977 (31.1 PPG)',
      '3× All-Star · 3× All-NBA (2× 1.º) con Jazz',
      'Partido de 68 puntos (1977) · Hall of Fame 1987',
    ],
    bioSummary:
      '"Pistol Pete" fue la primera gran superestrella de la franquicia en Nueva Orleans y un mago adelantado varias décadas con el manejo del balón.',
  },
];
