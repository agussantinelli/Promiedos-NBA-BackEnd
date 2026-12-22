import type { TeamHistoryProfileSeed } from './types';

export const TEAM_HISTORY_PROFILES: TeamHistoryProfileSeed[] = [
  {
    teamAbbr: 'ATL',
    foundedYear: 1946,
    originLeague: 'NBL',
    previousNames: [
      'Tri-Cities Blackhawks (1946–1951)',
      'Milwaukee Hawks (1951–1955)',
      'St. Louis Hawks (1955–1968)',
    ],
    primaryColor: '#E03A3E',
    secondaryColor: '#C1D32F',
    accentColor: '#26282A',
    rivals: ['BOS', 'NYK', 'MIA'],
    motto: 'True to Atlanta',
    historySummary:
      'Una de las franquicias más longevas del básquet estadounidense. Alcanzó su único campeonato NBA en 1958 como St. Louis Hawks de la mano de Bob Pettit frente a los Celtics, y se mudó a Atlanta en 1968. En los 80 brilló con el espectáculo aéreo de Dominique Wilkins y en 2015 firmó una histórica fase regular de 60 victorias.',
    idiosyncrasy:
      'Franquicia profundamente ligada a la cultura urbana y musical de Atlanta. Históricamente asociada al juego vertical, las volcadas de "The Human Highlight Film" y el básquet veloz de perímetro; una plaza vibrante que suele incomodar a los gigantes del Este en Playoffs.',
  },
  {
    teamAbbr: 'BOS',
    foundedYear: 1946,
    originLeague: 'BAA',
    previousNames: [],
    primaryColor: '#007A33',
    secondaryColor: '#BA9653',
    accentColor: '#FFFFFF',
    rivals: ['LAL', 'PHI', 'NYK', 'MIA'],
    motto: 'Banner 18 & Pride',
    historySummary:
      'Miembro fundador de la BAA y máximo ganador histórico de la NBA con 18 campeonatos. Construyó la mayor dinastía del deporte con Bill Russell y Red Auerbach (11 anillos en 13 años), dominó los 80 con Larry Bird, volvió a la cima en 2008 con el Big Three y recuperó el trono absoluto en 2024 con Jayson Tatum y Jaylen Brown.',
    idiosyncrasy:
      'Mística pura, parquet legendario y cultura ganadora sin concesiones. En Boston no se cuelgan banderines de división ni de conferencia: solo cuentan los anillos. Identidad obrera, defensa física, juego colectivo y la rivalidad más grande de la historia frente a los Lakers.',
  },
  {
    teamAbbr: 'BKN',
    foundedYear: 1967,
    originLeague: 'ABA',
    previousNames: [
      'New Jersey Americans (1967–1968)',
      'New York Nets (1968–1977)',
      'New Jersey Nets (1977–2012)',
    ],
    primaryColor: '#000000',
    secondaryColor: '#FFFFFF',
    accentColor: '#707271',
    rivals: ['NYK', 'BOS', 'PHI'],
    motto: 'Brooklyn Grit',
    historySummary:
      'Nacidos en la ABA, conquistaron dos títulos (1974 y 1976) liderados por Julius "Dr. J" Erving antes de fusionarse con la NBA. Como New Jersey Nets disputaron dos Finales NBA consecutivas (2002 y 2003) bajo la batuta de Jason Kidd, y en 2012 se trasladaron a Brooklyn para abrir una nueva era en Nueva York.',
    idiosyncrasy:
      'Estética minimalista en blanco y negro, identidad callejera inspirada en el básquet de playground neoyorquino y orgullo de hermano rebelde frente a los Knicks. Su ADN combina herencia espectacular de la ABA con una marca moderna y vanguardista.',
  },
  {
    teamAbbr: 'CHA',
    foundedYear: 1988,
    originLeague: 'NBA',
    previousNames: [
      'Charlotte Hornets (1988–2002)',
      'Charlotte Bobcats (2004–2014)',
    ],
    primaryColor: '#1D1160',
    secondaryColor: '#00788C',
    accentColor: '#A1A1A4',
    rivals: ['MIA', 'ATL', 'ORL'],
    motto: 'Buzz City',
    historySummary:
      'Irrumpieron en 1988 convirtiéndose en fenómeno de taquilla durante los 90 con Alonzo Mourning, Larry Johnson y Muggsy Bogues. Tras la mudanza original a Nueva Orleans y el regreso como Bobcats en 2004, recuperaron en 2014 el nombre Hornets y el historial 1988–2002 de Carolina del Norte.',
    idiosyncrasy:
      'Uno de los colores más icónicos de la cultura pop noventosa (turquesa y púrpura) en un estado obsesionado con el básquet universitario. Identidad fresca, juvenil y creativa, con el apodo "Buzz City" y una afición ansiosa por dar el salto definitivo en postemporada.',
  },
  {
    teamAbbr: 'CHI',
    foundedYear: 1966,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#CE1141',
    secondaryColor: '#000000',
    accentColor: '#FFFFFF',
    rivals: ['DET', 'NYK', 'CLE', 'MIA'],
    motto: 'See Red',
    historySummary:
      'Tercer equipo en la historia de la ciudad, transformado en ícono mundial durante la década de 1990. Con Michael Jordan, Scottie Pippen y Phil Jackson ganaron seis campeonatos en ocho años (dos three-peats: 1991–1993 y 1996–1998) sin perder jamás una serie final, incluyendo la mítica campaña del 72-10. En 2011 vivieron otro pico emotivo con Derrick Rose como MVP más joven.',
    idiosyncrasy:
      'Sinónimo global de la NBA. El rojo y negro, el toro inalterado desde 1966 y la entrada con "Sirius" forman parte del ADN del deporte. Plaza pasional, exigente y marcada para siempre por el estándar de excelencia competitiva de la era Jordan.',
  },
  {
    teamAbbr: 'CLE',
    foundedYear: 1970,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#860038',
    secondaryColor: '#FDBB30',
    accentColor: '#041E42',
    rivals: ['GSW', 'CHI', 'BOS', 'DET'],
    motto: 'Let Em Know',
    historySummary:
      'Tras décadas de cercanía con la gloria —el "Miracle of Richfield" de 1976 y el gran equipo de Mark Price y Brad Daugherty en los 80/90—, la llegada de LeBron James cambió su historia para siempre. Disputaron cinco Finales NBA y en 2016 rompieron 52 años de sequía deportiva de Cleveland remontando un 1-3 inédito ante los Warriors de 73 victorias.',
    idiosyncrasy:
      'Orgullo del Medio Oeste y resiliencia obrera. El título de 2016 y el célebre "¡Cleveland, esto es para vos!" definieron el carácter de una hinchada fiel que valora el esfuerzo colectivo, el juego físico interior y el sentido de pertenencia.',
  },
  {
    teamAbbr: 'DET',
    foundedYear: 1941,
    originLeague: 'NBL',
    previousNames: [
      'Fort Wayne Zollner Pistons (1941–1948)',
      'Fort Wayne Pistons (1948–1957)',
    ],
    primaryColor: '#C8102E',
    secondaryColor: '#1D42BA',
    accentColor: '#BEC0C2',
    rivals: ['CHI', 'BOS', 'LAL', 'IND'],
    motto: 'Detroit Basketball',
    historySummary:
      'Fundados en Fort Wayne y mudados a Detroit en 1957, forjaron dos de los equipos campeones más respetados de la liga: los "Bad Boys" de Isiah Thomas, Joe Dumars y Chuck Daly (bicampeones 1989–1990) y el bloque defensivo "Goin’ to Work" de 2004 (Billups, Hamilton, Prince y los Wallace), que derribó a los Lakers sin una superestrella convencional.',
    idiosyncrasy:
      'Básquet de overol, dureza física y defensa asfixiante. Reflejo directo de la "Motor City": equipos que se ganan el respeto chocando en la pintura, priorizando el sacrificio grupal por encima del brillo individual.',
  },
  {
    teamAbbr: 'IND',
    foundedYear: 1967,
    originLeague: 'ABA',
    previousNames: [],
    primaryColor: '#002D62',
    secondaryColor: '#FDBB30',
    accentColor: '#BEC0C2',
    rivals: ['NYK', 'DET', 'MIA', 'OKC'],
    motto: 'Boom Baby!',
    historySummary:
      'La dinastía más ganadora de la ABA con tres títulos (1970, 1972 y 1973) liderados por Mel Daniels, George McGinnis y Bobby "Slick" Leonard. En la NBA se convirtieron en contendientes eternos: Reggie Miller protagonizó gestas inolvidables en los 90 y alcanzó las Finales de 2000; décadas después volvieron a acariciar el anillo llevando a 7 juegos las Finales NBA 2025 ante OKC.',
    idiosyncrasy:
      'En Indiana el básquet es religión ("In 49 states it’s just basketball, but this is Indiana"). Identidad disciplinada, tiro exterior letal, ritmo alto y una afición que entiende el juego al detalle y hace del campo propio un hervidero.',
  },
  {
    teamAbbr: 'MIA',
    foundedYear: 1988,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#98002E',
    secondaryColor: '#F9A01B',
    accentColor: '#000000',
    rivals: ['NYK', 'BOS', 'IND', 'DAL'],
    motto: 'Heat Culture',
    historySummary:
      'La franquicia de expansión más exitosa de la era moderna. Desde la llegada de Pat Riley en 1995 construyó una máquina competitiva: ganó su primer anillo en 2006 con Dwyane Wade y Shaquille O’Neal, alcanzó cuatro Finales seguidas con el Big Three (LeBron, Wade y Bosh, campeones 2012 y 2013) y volvió a dos Finales más (2020 y 2023) bajo el mando de Erik Spoelstra.',
    idiosyncrasy:
      'Definidos por la famosa "Heat Culture": disciplina militar, acondicionamiento físico extremo, defensa de hierro y capacidad única para potenciar jugadores no drafteados. Todo envuelto en el glamour nocturno y la energía latina de Miami.',
  },
  {
    teamAbbr: 'MIL',
    foundedYear: 1968,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#00471B',
    secondaryColor: '#EEE1C6',
    accentColor: '#0077C0',
    rivals: ['CHI', 'BOS', 'PHI', 'MIA'],
    motto: 'Fear the Deer',
    historySummary:
      'Apenas tres años después de nacer ya eran campeones NBA: en 1971 arrasaron con Kareem Abdul-Jabbar y Oscar Robertson. Sostuvieron un nivel altísimo en los 80 con Sidney Moncrief y Don Nelson, y tras 50 años de espera volvieron a conquistar el anillo en 2021 con una actuación legendaria de Giannis Antetokounmpo (50 puntos en el Juego 6).',
    idiosyncrasy:
      'Mercado chico con mentalidad gigante. Combinan sobriedad de Wisconsin, devoción comunitaria alrededor del "Deer District" y una identidad contemporánea basada en el dominio físico, la lealtad y la potencia interior.',
  },
  {
    teamAbbr: 'NYK',
    foundedYear: 1946,
    originLeague: 'BAA',
    previousNames: ['New York Knickerbockers'],
    primaryColor: '#006BB6',
    secondaryColor: '#F58426',
    accentColor: '#BEC0C2',
    rivals: ['BOS', 'MIA', 'IND', 'BKN', 'CHI'],
    motto: 'New York Forever',
    historySummary:
      'Pioneros absolutos de la liga (ganaron el primer partido oficial de la historia en 1946). Tocaron el cielo en 1970 y 1973 con Willis Reed, Walt Frazier y Red Holzman, marcaron los 90 con la garra de Patrick Ewing y, tras 53 años de espera, conquistaron su tercer anillo en 2026 con Jalen Brunson como Finals MVP frente a San Antonio Spurs.',
    idiosyncrasy:
      'La "Meca del Básquet" en el Madison Square Garden. Presión mediática descomunal, hinchada conocedora y apasionada que idolatra a los jugadores duros, valientes y con carácter para aparecer en las noches grandes de Manhattan.',
  },
  {
    teamAbbr: 'ORL',
    foundedYear: 1989,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#0077C0',
    secondaryColor: '#C4CED4',
    accentColor: '#000000',
    rivals: ['MIA', 'BOS', 'CLE', 'ATL'],
    motto: 'Pure Magic',
    historySummary:
      'Su historia está marcada por pívots generacionales y explosiones juveniles. En 1995 alcanzaron las Finales NBA con Shaquille O’Neal y Penny Hardaway tras eliminar a los Bulls de Jordan; en 2009 regresaron a las Finales con Dwight Howard rodeado de tiradores, y hoy reconstruyen alrededor del tamaño y el talento joven de Paolo Banchero.',
    idiosyncrasy:
      'Estética clásica de rayas finas y estrellas noventosas. Tradición de apostar por talento interior dominante, envergadura defensiva y equipos atléticos que buscan darle a Orlando el primer título de su historia.',
  },
  {
    teamAbbr: 'PHI',
    foundedYear: 1946,
    originLeague: 'NBL',
    previousNames: ['Syracuse Nationals (1946–1963)'],
    primaryColor: '#006BB6',
    secondaryColor: '#ED174C',
    accentColor: '#002B5C',
    rivals: ['BOS', 'NYK', 'LAL', 'MIL'],
    motto: 'Phila Unite',
    historySummary:
      'Ganaron su primer anillo en 1955 como Syracuse Nationals y se mudaron a Filadelfia en 1963. Campeones de 1967 con el imparable Wilt Chamberlain y de 1983 con Julius Erving y Moses Malone ("Fo’, Fo’, Fo’"). Marcaron una generación en 2001 con el espíritu rebelde de Allen Iverson y protagonizaron la era de "The Process" con Joel Embiid.',
    idiosyncrasy:
      'Una de las plazas más intensas, exigentes y crudas del deporte norteamericano. En Filadelfia se perdona fallar un tiro, pero nunca la falta de entrega; ciudad histórica de grandes pívots, orgullo patriótico de 1776 y rivalidad visceral con Boston.',
  },
  {
    teamAbbr: 'TOR',
    foundedYear: 1995,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#CE1141',
    secondaryColor: '#000000',
    accentColor: '#A1A1A4',
    rivals: ['BOS', 'PHI', 'BKN', 'MIL'],
    motto: 'We The North',
    historySummary:
      'Única franquicia canadiense vigente de la NBA, nacida en la ciudad donde se jugó el primer partido oficial de la BAA en 1946. Vince Carter puso al básquet canadiense en el mapa mundial con sus volcadas; años después, Kyle Lowry y Kawhi Leonard llevaron a Toronto a un título histórico en 2019 tras el legendario tiro de los cuatro rebotes ante Sixers.',
    idiosyncrasy:
      'Orgullo nacional de todo un país detrás de un solo equipo. El lema "We The North", el fenómeno de "Jurassic Park" afuera del estadio y una identidad multicultural y tenaz que rompió el prejuicio de que las estrellas no ganaban en Canadá.',
  },
  {
    teamAbbr: 'WAS',
    foundedYear: 1961,
    originLeague: 'NBA',
    previousNames: [
      'Chicago Packers (1961–1962)',
      'Chicago Zephyrs (1962–1963)',
      'Baltimore Bullets (1963–1973)',
      'Capital Bullets (1973–1974)',
      'Washington Bullets (1974–1997)',
    ],
    primaryColor: '#002B5C',
    secondaryColor: '#E31837',
    accentColor: '#C4CED4',
    rivals: ['CLE', 'BOS', 'PHI', 'ATL'],
    motto: 'For The District',
    historySummary:
      'Primera franquicia moderna de expansión de la NBA (1961). Su época dorada llegó en los 70 como Bullets, disputando cuatro Finales NBA y ganando el título de 1978 con Wes Unseld y Elvin Hayes. Rebautizados Wizards en 1997, vivieron el regreso de Michael Jordan (2001–2003) y etapas vibrantes con Gilbert Arenas, John Wall y Bradley Beal.',
    idiosyncrasy:
      'Identidad anclada en la capital estadounidense ("DMV"), semillero histórico de talento callejero. Combinan colores patrióticos con una búsqueda constante de reconstruir la mística ganadora de los viejos Bullets de los 70.',
  },
  {
    teamAbbr: 'DAL',
    foundedYear: 1980,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#00538C',
    secondaryColor: '#002B5E',
    accentColor: '#B8C4CA',
    rivals: ['SAS', 'HOU', 'MIA', 'PHX'],
    motto: 'MFFL (Mavs Fan For Life)',
    historySummary:
      'Tras una década competitiva en los 80, la llegada de Dirk Nowitzki en 1998 transformó a Dallas en potencia sostenida. En 2011 conquistaron uno de los campeonatos más valorados de la historia derrotando al Big Three de Miami sin otro All-Star junto al alemán. En la era reciente sumaron las Finales de 2024 y abrieron un nuevo capítulo con el ROY 2026 Cooper Flagg.',
    idiosyncrasy:
      'Pioneros absolutos en apostar por el talento europeo y el juego espaciado ("stretch four"). Franquicia innovadora, fiel a sus ídolos y protagonista permanente del triángulo de rivalidades texanas frente a Spurs y Rockets.',
  },
  {
    teamAbbr: 'DEN',
    foundedYear: 1967,
    originLeague: 'ABA',
    previousNames: ['Denver Rockets (1967–1974)'],
    primaryColor: '#0E2240',
    secondaryColor: '#FEC524',
    accentColor: '#8B2131',
    rivals: ['LAL', 'UTA', 'MIN', 'PHX'],
    motto: 'Mile High Basketball',
    historySummary:
      'Originarios de la ABA, fueron finalistas en 1976 y durante los 80 se distinguieron por ofensivas frenéticas con Alex English. Firmaron la hazaña histórica del #8 venciendo al #1 en 1994 con Dikembe Mutombo, brillaron con Carmelo Anthony y alcanzaron la gloria máxima en 2023 ganando su primer título NBA con el genio de Nikola Jokić y Jamal Murray.',
    idiosyncrasy:
      'La ventaja natural de jugar en la altura de las Montañas Rocosas ("Mile High City") combinada con el básquet cerebral, altruista y casi telepático de la era Jokić. Identidad paciente y orgánica, construida desde el Draft.',
  },
  {
    teamAbbr: 'GSW',
    foundedYear: 1946,
    originLeague: 'BAA',
    previousNames: [
      'Philadelphia Warriors (1946–1962)',
      'San Francisco Warriors (1962–1971)',
    ],
    primaryColor: '#1D428A',
    secondaryColor: '#FFC72C',
    accentColor: '#26282A',
    rivals: ['CLE', 'LAL', 'SAC', 'HOU'],
    motto: 'Strength in Numbers',
    historySummary:
      'Ganadores del primer campeonato en la historia de la liga (1947) y del de 1956 en Filadelfia, casa de los 100 puntos de Wilt Chamberlain y campeones en 1975 con Rick Barry. A partir de 2015 cambiaron el básquet moderno para siempre: con Stephen Curry, Klay Thompson, Draymond Green y Steve Kerr levantaron cuatro anillos (2015, 2017, 2018 y 2022) y firmaron el récord histórico de 73-9.',
    idiosyncrasy:
      'La revolución del triple, el movimiento sin balón y la alegría de jugar ("Joy"). Su filosofía "Strength in Numbers" y el espíritu innovador de la Bahía de San Francisco reescribieron la geometría del básquet mundial.',
  },
  {
    teamAbbr: 'HOU',
    foundedYear: 1967,
    originLeague: 'NBA',
    previousNames: ['San Diego Rockets (1967–1971)'],
    primaryColor: '#CE1141',
    secondaryColor: '#000000',
    accentColor: '#C4CED4',
    rivals: ['SAS', 'DAL', 'UTA', 'GSW'],
    motto: 'Clutch City',
    historySummary:
      'Mudados desde San Diego en 1971, tuvieron a Moses Malone y a las "Torres Gemelas" (Olajuwon y Sampson) en los 80 antes de tocar el cielo con el bicampeonato 1994–1995 liderado por Hakeem Olajuwon. Más tarde marcaron época con Yao Ming y Tracy McGrady, y revolucionaron la analítica en los 2010 con James Harden.',
    idiosyncrasy:
      'Bautizados "Clutch City" en 1994 tras revertir el mote burlón de "Choke City" para ganar dos anillos seguidos ("Never underestimate the heart of a champion"). Tradición de pívots elegantes y vanguardia táctica/estadística.',
  },
  {
    teamAbbr: 'LAC',
    foundedYear: 1970,
    originLeague: 'NBA',
    previousNames: [
      'Buffalo Braves (1970–1978)',
      'San Diego Clippers (1978–1984)',
      'Los Angeles Clippers (1984–2024)',
    ],
    primaryColor: '#C8102E',
    secondaryColor: '#1D428A',
    accentColor: '#BEC0C2',
    rivals: ['LAL', 'GSW', 'PHX', 'DAL'],
    motto: 'Clipper Nation',
    historySummary:
      'Nacidos como Buffalo Braves —donde Bob McAdoo fue MVP en 1975—, pasaron por San Diego antes de instalarse en Los Ángeles en 1984. Durante décadas cargaron con fama de equipo maldito, hasta transformarse en potencia constante con la era espectacular de "Lob City" (Chris Paul y Blake Griffin) y luego con Kawhi Leonard, llegando a sus primeras Finales del Oeste en 2021.',
    idiosyncrasy:
      'El espíritu del "underdog" obrero frente al brillo hollywoodense de los Lakers. Con estadio propio y una hinchada fiel en el sector más ruidoso de la cancha ("The Wall"), construyen una identidad propia, frontal y sin complejos.',
  },
  {
    teamAbbr: 'LAL',
    foundedYear: 1947,
    originLeague: 'NBL',
    previousNames: ['Minneapolis Lakers (1947–1960)'],
    primaryColor: '#552583',
    secondaryColor: '#FDB927',
    accentColor: '#000000',
    rivals: ['BOS', 'LAC', 'SAC', 'SAS', 'DEN'],
    motto: 'Showtime & LakeShow',
    historySummary:
      'Sinónimo de dinastías y superestrellas en todas las eras: cinco títulos en Minneapolis con George Mikan, el anillo de 1972 con Jerry West y Wilt Chamberlain, la era "Showtime" de los 80 (5 títulos con Magic y Kareem), el three-peat de Shaq y Kobe (2000–2002), el bicampeonato de Kobe y Pau Gasol (2009–2010) y el 17.º campeonato en 2020 con LeBron James y Anthony Davis.',
    idiosyncrasy:
      'Púrpura y oro, Hollywood, glamour y exigencia absoluta. Es la franquicia imán de las mayores estrellas de la historia: jugar en Los Ángeles significa convivir con el espectáculo, las celebridades en primera fila y la obligación eterna de pelear por el anillo.',
  },
  {
    teamAbbr: 'MEM',
    foundedYear: 1995,
    originLeague: 'NBA',
    previousNames: ['Vancouver Grizzlies (1995–2001)'],
    primaryColor: '#5D76A9',
    secondaryColor: '#12173F',
    accentColor: '#F5B112',
    rivals: ['GSW', 'LAL', 'OKC', 'SAS'],
    motto: 'Grit and Grind',
    historySummary:
      'Nacidos en Vancouver en 1995 y mudados a Memphis en 2001, encontraron su primer emblema en Pau Gasol (ROY 2002). En los 2010 forjaron su época más recordada con el "Grit and Grind" de Marc Gasol, Zach Randolph, Tony Allen y Mike Conley (Finales del Oeste 2013), y en la década de 2020 renovaron su explosividad con Ja Morant y Jaren Jackson Jr.',
    idiosyncrasy:
      'Corazón obrero del sur estadounidense y cultura musical del blues/hip-hop de Memphis. El sello "Grit and Grind" representa defensa física, choque constante, cero miedo ante rivales más famosos y una personalidad irreverente.',
  },
  {
    teamAbbr: 'MIN',
    foundedYear: 1989,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#0C2340',
    secondaryColor: '#236192',
    accentColor: '#78BE20',
    rivals: ['DEN', 'OKC', 'DAL', 'MEM'],
    motto: 'Wolves Back',
    historySummary:
      'Creados en 1989, vivieron su primera gran etapa gracias a Kevin Garnett, MVP de 2004 y líder de las Finales del Oeste de ese año. Tras una larga travesía en el desierto, resurgieron con fuerza en la década de 2020 de la mano del carisma de Anthony Edwards y la muralla defensiva de Rudy Gobert, devolviendo a Minnesota a la élite del Oeste.',
    idiosyncrasy:
      'Identidad fría del norte transformada en fuego competitivo. Afición resiliente que sufrió años difíciles y hoy abraza con fervor el descaro atlético, la defensa de élite y el hambre de revancha de una generación joven.',
  },
  {
    teamAbbr: 'NOP',
    foundedYear: 2002,
    originLeague: 'NBA',
    previousNames: [
      'New Orleans Hornets (2002–2005)',
      'New Orleans/Oklahoma City Hornets (2005–2007)',
      'New Orleans Hornets (2007–2013)',
    ],
    primaryColor: '#0C2340',
    secondaryColor: '#C8102E',
    accentColor: '#85714D',
    rivals: ['MEM', 'HOU', 'SAS', 'LAL'],
    motto: 'Won’t Bow Down',
    historySummary:
      'Llegaron a Luisiana en 2002 y superaron la devastación del huracán Katrina jugando temporalmente en Oklahoma City antes de volver a casa. Han contado con talentos élite del Draft como Chris Paul, Anthony Davis y Zion Williamson; en 2013 adoptaron el nombre Pelicans en homenaje al ave estatal de Luisiana.',
    idiosyncrasy:
      'Espíritu festivo de Nueva Orleans, Mardi Gras y música jazz mezclado con resiliencia comunitaria. Una plaza cálida y auténtica que busca consolidar su primera gran campaña profunda en Playoffs.',
  },
  {
    teamAbbr: 'OKC',
    foundedYear: 1967,
    originLeague: 'NBA',
    previousNames: ['Seattle SuperSonics (1967–2008)'],
    primaryColor: '#007AC1',
    secondaryColor: '#EF3B24',
    accentColor: '#002D62',
    rivals: ['IND', 'DEN', 'MIN', 'GSW', 'DAL'],
    motto: 'Thunder Up',
    historySummary:
      'Como Seattle SuperSonics ganaron el campeonato NBA de 1979 con Dennis Johnson y marcaron los 90 con Gary Payton y Shawn Kemp. Tras mudarse a Oklahoma City en 2008, construyeron un núcleo histórico con Kevin Durant, Russell Westbrook y James Harden (Finales 2012) y, tras una reconstrucción maestra de Sam Presti, conquistaron el campeonato NBA 2025 en 7 juegos con Shai Gilgeous-Alexander como MVP y Finals MVP.',
    idiosyncrasy:
      'Modelo mundial de gestión deportiva, desarrollo juvenil y scouting de Draft. En Oklahoma City el estadio ruge como un recinto universitario ("Loud City"): identidad colectiva, química absoluta y defensa perimetral incansable.',
  },
  {
    teamAbbr: 'PHX',
    foundedYear: 1968,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#1D1160',
    secondaryColor: '#E56020',
    accentColor: '#F9AD1B',
    rivals: ['SAS', 'LAL', 'DAL', 'DEN'],
    motto: 'The Valley',
    historySummary:
      'Una de las franquicias con mejor porcentaje histórico de victorias sin haber ganado todavía el anillo. Disputaron tres Finales NBA inolvidables: 1976 (con el célebre Juego 5 de tres prórrogas), 1993 con el MVP Charles Barkley frente a los Bulls, y 2021 con Devin Booker y Chris Paul. Además revolucionaron la liga en los 2000 con el "Seven Seconds or Less" de Steve Nash y Amar’e Stoudemire.',
    idiosyncrasy:
      'Básquet vistoso, ofensivo y veloz bajo el sol del desierto de Arizona. La estética "The Valley" y la memoria del juego vertiginoso de Nash/D’Antoni definen a una afición que sueña con tachar de una vez la cuenta pendiente del campeonato.',
  },
  {
    teamAbbr: 'POR',
    foundedYear: 1970,
    originLeague: 'NBA',
    previousNames: [],
    primaryColor: '#E03A3E',
    secondaryColor: '#000000',
    accentColor: '#FFFFFF',
    rivals: ['LAL', 'OKC', 'DEN', 'UTA'],
    motto: 'Rip City',
    historySummary:
      'En 1977 protagonizaron la "Blazermania" ganando su único campeonato NBA con un juego colectivo de ensueño liderado por Bill Walton y Jack Ramsay. Regresaron a las Finales en 1990 y 1992 con Clyde Drexler, tuvieron grandes batallas en el 2000 y disfrutaron una década de tiros imposibles con Damian Lillard ("Dame Time").',
    idiosyncrasy:
      '"Rip City" es una de las comunidades más leales del deporte norteamericano (dueña de rachas históricas de llenos totales). Identidad de orgullo local del Pacífico Noroeste, marcada por el amor incondicional al equipo y la melancolía de lesiones históricas que frenaron dinastías.',
  },
  {
    teamAbbr: 'SAC',
    foundedYear: 1945,
    originLeague: 'NBL',
    previousNames: [
      'Rochester Royals (1945–1957)',
      'Cincinnati Royals (1957–1972)',
      'Kansas City-Omaha Kings (1972–1975)',
      'Kansas City Kings (1975–1985)',
    ],
    primaryColor: '#5A2D81',
    secondaryColor: '#63727A',
    accentColor: '#000000',
    rivals: ['LAL', 'GSW', 'PHX'],
    motto: 'Light the Beam',
    historySummary:
      'La franquicia en actividad más antigua con raíces en la NBL. Conquistaron el título NBA de 1951 como Rochester Royals y fueron el hogar de Oscar Robertson y su mítico triple-doble de temporada en Cincinnati. En Sacramento enamoraron al mundo a comienzos de los 2000 con el "Greatest Show on Court" (Chris Webber, Peja Stojaković, Jason Williams y Vlade Divac).',
    idiosyncrasy:
      'Público ruidoso y fiel hasta los cencerros (cowbells) que en 2013 logró frenar la mudanza de la franquicia. Hoy su ritual "Light the Beam" —un rayo láser púrpura hacia el cielo tras cada victoria— simboliza la mística y el renacer de Sacramento.',
  },
  {
    teamAbbr: 'SAS',
    foundedYear: 1967,
    originLeague: 'ABA',
    previousNames: [
      'Dallas Chaparrals (1967–1970, 1971–1973)',
      'Texas Chaparrals (1970–1971)',
    ],
    primaryColor: '#000000',
    secondaryColor: '#C4CED4',
    accentColor: '#FFFFFF',
    rivals: ['LAL', 'DAL', 'HOU', 'PHX', 'MIA'],
    motto: 'Pound the Rock',
    historySummary:
      'Llegados desde la ABA con la elegancia anotadora de George "Iceman" Gervin, se convirtieron en la organización modelo del deporte mundial durante dos décadas bajo Gregg Popovich y Tim Duncan. Conquistaron cinco campeonatos NBA (1999, 2003, 2005, 2007 y 2014) con David Robinson y el mítico Big Three junto a Manu Ginóbili y Tony Parker, y abrieron una nueva era estelar con Victor Wembanyama (Finales NBA 2026).',
    idiosyncrasy:
      'El templo del básquet colectivo ("The Beautiful Game"), los fundamentos, la humildad y el scouting internacional —pioneros en abrir las puertas a figuras de Argentina y Europa—. Sobriedad en plata y negro, cultura familiar y respeto absoluto por el pase extra.',
  },
  {
    teamAbbr: 'UTA',
    foundedYear: 1974,
    originLeague: 'NBA',
    previousNames: ['New Orleans Jazz (1974–1979)'],
    primaryColor: '#002B5C',
    secondaryColor: '#F9A01B',
    accentColor: '#00471B',
    rivals: ['HOU', 'DEN', 'LAL', 'CHI'],
    motto: 'Take Note',
    historySummary:
      'Nacidos en Nueva Orleans con la magia de "Pistol" Pete Maravich, se mudaron a Salt Lake City en 1979 conservando el nombre Jazz. Bajo la dirección eterna de Jerry Sloan construyeron una de las duplas más icónicas de todos los tiempos: John Stockton y Karl Malone, protagonistas de las Finales NBA de 1997 y 1998 frente a los Bulls de Jordan.',
    idiosyncrasy:
      'Disciplina táctica, ejecución quirúrgica del pick-and-roll y una de las localías más difíciles de la liga por la altitud y la intensidad de Salt Lake City. Tradición de regularidad competitiva y básquet ordenado.',
  },
];
