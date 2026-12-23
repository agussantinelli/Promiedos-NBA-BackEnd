import type { AwardType } from '../schema';
import type { HistoryAwardSeed, HistoryPlayerSeed } from './types';

type YearToken = number | readonly [number, number];
type AllNbaTier = 1 | 2 | 3;

interface AllNbaStint {
  teamAbbr: string | null;
  tier: AllNbaTier;
  league?: 'NBA' | 'ABA';
  years: readonly YearToken[];
}

interface AllNbaCareerSeed {
  playerKey: string;
  stints: readonly AllNbaStint[];
}

export const ALL_NBA_EXTRA_PLAYERS: HistoryPlayerSeed[] = [
  {
    key: 'tim-hardaway',
    firstName: 'Tim',
    lastName: 'Hardaway',
    teamAbbr: 'MIA',
    position: 'G',
    jerseyNumber: 10,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'lamarcus-aldridge',
    firstName: 'LaMarcus',
    lastName: 'Aldridge',
    teamAbbr: 'POR',
    position: 'F',
    jerseyNumber: 12,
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
  {
    key: 'bernard-king',
    firstName: 'Bernard',
    lastName: 'King',
    teamAbbr: 'NYK',
    position: 'F',
    jerseyNumber: 30,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'penny-hardaway',
    firstName: 'Anfernee',
    lastName: 'Hardaway',
    teamAbbr: 'ORL',
    position: 'G',
    jerseyNumber: 1,
    isActive: false,
    era: 'NBA',
  },
];

const ALL_NBA_CAREERS: AllNbaCareerSeed[] = [
  {
    playerKey: 'lebron-james',
    stints: [
      { teamAbbr: 'CLE', tier: 1, years: [2006, [2008, 2010], [2015, 2018]] },
      { teamAbbr: 'MIA', tier: 1, years: [[2011, 2014]] },
      { teamAbbr: 'LAL', tier: 1, years: [2020] },
      { teamAbbr: 'CLE', tier: 2, years: [2005, 2007] },
      { teamAbbr: 'LAL', tier: 2, years: [2021, 2025] },
      { teamAbbr: 'LAL', tier: 3, years: [2019, [2022, 2024]] },
    ],
  },
  {
    playerKey: 'kareem-abdul-jabbar',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [[1971, 1974]] },
      { teamAbbr: 'LAL', tier: 1, years: [1976, 1977, 1980, 1981, 1984, 1986] },
      { teamAbbr: 'MIL', tier: 2, years: [1970] },
      { teamAbbr: 'LAL', tier: 2, years: [1978, 1979, 1983, 1985] },
    ],
  },
  {
    playerKey: 'kobe-bryant',
    stints: [
      {
        teamAbbr: 'LAL',
        tier: 1,
        years: [
          [2002, 2004],
          [2006, 2013],
        ],
      },
      { teamAbbr: 'LAL', tier: 2, years: [2000, 2001] },
      { teamAbbr: 'LAL', tier: 3, years: [1999, 2005] },
    ],
  },
  {
    playerKey: 'tim-duncan',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [[1998, 2005], 2007, 2013] },
      { teamAbbr: 'SAS', tier: 2, years: [2006, 2008, 2009] },
      { teamAbbr: 'SAS', tier: 3, years: [2010, 2015] },
    ],
  },
  {
    playerKey: 'karl-malone',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [[1989, 1999]] },
      { teamAbbr: 'UTA', tier: 2, years: [1988, 2000] },
      { teamAbbr: 'UTA', tier: 3, years: [2001] },
    ],
  },
  {
    playerKey: 'shaquille-oneal',
    stints: [
      { teamAbbr: 'LAL', tier: 1, years: [1998, [2000, 2004]] },
      { teamAbbr: 'MIA', tier: 1, years: [2005, 2006] },
      { teamAbbr: 'ORL', tier: 2, years: [1995] },
      { teamAbbr: 'LAL', tier: 2, years: [1999] },
      { teamAbbr: 'ORL', tier: 3, years: [1994, 1996] },
      { teamAbbr: 'LAL', tier: 3, years: [1997] },
      { teamAbbr: 'PHX', tier: 3, years: [2009] },
    ],
  },
  {
    playerKey: 'kevin-durant',
    stints: [
      { teamAbbr: 'OKC', tier: 1, years: [[2010, 2014]] },
      { teamAbbr: 'GSW', tier: 1, years: [2018] },
      { teamAbbr: 'OKC', tier: 2, years: [2016] },
      { teamAbbr: 'GSW', tier: 2, years: [2017, 2019] },
      { teamAbbr: 'BKN', tier: 2, years: [2022] },
      { teamAbbr: 'PHX', tier: 2, years: [2024] },
      { teamAbbr: 'HOU', tier: 2, years: [2026] },
    ],
  },
  {
    playerKey: 'bob-cousy',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1952, 1961]] },
      { teamAbbr: 'BOS', tier: 2, years: [1962, 1963] },
    ],
  },
  {
    playerKey: 'jerry-west',
    stints: [
      {
        teamAbbr: 'LAL',
        tier: 1,
        years: [
          [1962, 1967],
          [1970, 1973],
        ],
      },
      { teamAbbr: 'LAL', tier: 2, years: [1968, 1969] },
    ],
  },
  {
    playerKey: 'dolph-schayes',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [[1952, 1955], 1957, 1958] },
      { teamAbbr: 'PHI', tier: 2, years: [1950, 1951, 1956, [1959, 1961]] },
    ],
  },
  {
    playerKey: 'hakeem-olajuwon',
    stints: [
      { teamAbbr: 'HOU', tier: 1, years: [[1987, 1989], 1993, 1994, 1997] },
      { teamAbbr: 'HOU', tier: 2, years: [1986, 1990, 1996] },
      { teamAbbr: 'HOU', tier: 3, years: [1991, 1995, 1999] },
    ],
  },
  {
    playerKey: 'dirk-nowitzki',
    stints: [
      { teamAbbr: 'DAL', tier: 1, years: [[2005, 2007], 2009] },
      { teamAbbr: 'DAL', tier: 2, years: [2002, 2003, 2008, 2010, 2011] },
      { teamAbbr: 'DAL', tier: 3, years: [2001, 2004, 2012] },
    ],
  },
  {
    playerKey: 'julius-erving',
    stints: [
      { teamAbbr: null, tier: 2, league: 'ABA', years: [1972] },
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1973] },
      { teamAbbr: 'BKN', tier: 1, league: 'ABA', years: [[1974, 1976]] },
      { teamAbbr: 'PHI', tier: 1, league: 'NBA', years: [1978, [1980, 1983]] },
      { teamAbbr: 'PHI', tier: 2, league: 'NBA', years: [1977, 1984] },
    ],
  },
  {
    playerKey: 'michael-jordan',
    stints: [
      {
        teamAbbr: 'CHI',
        tier: 1,
        years: [
          [1987, 1993],
          [1996, 1998],
        ],
      },
      { teamAbbr: 'CHI', tier: 2, years: [1985] },
    ],
  },
  {
    playerKey: 'bob-pettit',
    stints: [
      { teamAbbr: 'ATL', tier: 1, years: [[1955, 1964]] },
      { teamAbbr: 'ATL', tier: 2, years: [1965] },
    ],
  },
  {
    playerKey: 'oscar-robertson',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [[1961, 1969]] },
      { teamAbbr: 'SAC', tier: 2, years: [1970] },
      { teamAbbr: 'MIL', tier: 2, years: [1971] },
    ],
  },
  {
    playerKey: 'charles-barkley',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [[1988, 1991]] },
      { teamAbbr: 'PHX', tier: 1, years: [1993] },
      { teamAbbr: 'PHI', tier: 2, years: [1986, 1987, 1992] },
      { teamAbbr: 'PHX', tier: 2, years: [1994, 1995] },
      { teamAbbr: 'PHX', tier: 3, years: [1996] },
    ],
  },
  {
    playerKey: 'stephen-curry',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [2015, 2016, 2019, 2021] },
      { teamAbbr: 'GSW', tier: 2, years: [2014, 2017, 2022, 2023, 2025] },
      { teamAbbr: 'GSW', tier: 3, years: [2018, 2024] },
    ],
  },
  {
    playerKey: 'chris-paul',
    stints: [
      { teamAbbr: 'NOP', tier: 1, years: [2008] },
      { teamAbbr: 'LAC', tier: 1, years: [[2012, 2014]] },
      { teamAbbr: 'NOP', tier: 2, years: [2009] },
      { teamAbbr: 'LAC', tier: 2, years: [2015, 2016] },
      { teamAbbr: 'OKC', tier: 2, years: [2020] },
      { teamAbbr: 'PHX', tier: 2, years: [2021] },
      { teamAbbr: 'NOP', tier: 3, years: [2011] },
      { teamAbbr: 'PHX', tier: 3, years: [2022] },
    ],
  },
  {
    playerKey: 'john-havlicek',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1971, 1974]] },
      {
        teamAbbr: 'BOS',
        tier: 2,
        years: [1964, 1966, [1968, 1970], 1975, 1976],
      },
    ],
  },
  {
    playerKey: 'bill-russell',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [1959, 1963, 1965] },
      {
        teamAbbr: 'BOS',
        tier: 2,
        years: [1958, [1960, 1962], 1964, [1966, 1968]],
      },
    ],
  },
  {
    playerKey: 'john-stockton',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [1994, 1995] },
      { teamAbbr: 'UTA', tier: 2, years: [[1988, 1990], 1992, 1993, 1996] },
      { teamAbbr: 'UTA', tier: 3, years: [1991, 1997, 1999] },
    ],
  },
  {
    playerKey: 'elgin-baylor',
    stints: [
      {
        teamAbbr: 'LAL',
        tier: 1,
        years: [
          [1959, 1965],
          [1967, 1969],
        ],
      },
    ],
  },
  {
    playerKey: 'larry-bird',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1980, 1988]] },
      { teamAbbr: 'BOS', tier: 2, years: [1990] },
    ],
  },
  {
    playerKey: 'magic-johnson',
    stints: [
      { teamAbbr: 'LAL', tier: 1, years: [[1983, 1991]] },
      { teamAbbr: 'LAL', tier: 2, years: [1982] },
    ],
  },
  {
    playerKey: 'wilt-chamberlain',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [[1960, 1962], 1964] },
      { teamAbbr: 'PHI', tier: 1, years: [[1966, 1968]] },
      { teamAbbr: 'GSW', tier: 2, years: [1963, 1965] },
      { teamAbbr: 'LAL', tier: 2, years: [1972] },
    ],
  },
  {
    playerKey: 'david-robinson',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [1991, 1992, 1995, 1996] },
      { teamAbbr: 'SAS', tier: 2, years: [1994, 1998] },
      { teamAbbr: 'SAS', tier: 3, years: [1990, 1993, 2000, 2001] },
    ],
  },
  {
    playerKey: 'rick-barry',
    stints: [
      {
        teamAbbr: 'GSW',
        tier: 1,
        league: 'NBA',
        years: [1966, 1967, [1974, 1976]],
      },
      { teamAbbr: 'GSW', tier: 2, league: 'NBA', years: [1973] },
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1969, 1970] },
      { teamAbbr: 'BKN', tier: 1, league: 'ABA', years: [1971, 1972] },
    ],
  },
  {
    playerKey: 'giannis-antetokounmpo',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [[2019, 2025]] },
      { teamAbbr: 'MIL', tier: 2, years: [2017, 2018] },
    ],
  },
  {
    playerKey: 'kevin-garnett',
    stints: [
      { teamAbbr: 'MIN', tier: 1, years: [2000, 2003, 2004] },
      { teamAbbr: 'BOS', tier: 1, years: [2008] },
      { teamAbbr: 'MIN', tier: 2, years: [2001, 2002, 2005] },
      { teamAbbr: 'MIN', tier: 3, years: [1999, 2007] },
    ],
  },
  {
    playerKey: 'gary-payton',
    stints: [
      { teamAbbr: 'OKC', tier: 1, years: [1998, 2000] },
      { teamAbbr: 'OKC', tier: 2, years: [[1995, 1997], 1999, 2002] },
      { teamAbbr: 'OKC', tier: 3, years: [1994, 2001] },
    ],
  },
  {
    playerKey: 'russell-westbrook',
    stints: [
      { teamAbbr: 'OKC', tier: 1, years: [2016, 2017] },
      { teamAbbr: 'OKC', tier: 2, years: [[2011, 2013], 2015, 2018] },
      { teamAbbr: 'OKC', tier: 3, years: [2019] },
      { teamAbbr: 'HOU', tier: 3, years: [2020] },
    ],
  },
  {
    playerKey: 'george-gervin',
    stints: [
      { teamAbbr: 'SAS', tier: 2, league: 'ABA', years: [1975, 1976] },
      { teamAbbr: 'SAS', tier: 1, league: 'NBA', years: [[1978, 1982]] },
      { teamAbbr: 'SAS', tier: 2, league: 'NBA', years: [1977, 1983] },
    ],
  },
  {
    playerKey: 'nikola-jokic',
    stints: [
      { teamAbbr: 'DEN', tier: 1, years: [2019, 2021, 2022, [2024, 2026]] },
      { teamAbbr: 'DEN', tier: 2, years: [2020, 2023] },
    ],
  },
  {
    playerKey: 'james-harden',
    stints: [
      { teamAbbr: 'HOU', tier: 1, years: [2014, 2015, [2017, 2020]] },
      { teamAbbr: 'HOU', tier: 3, years: [2013] },
      { teamAbbr: 'LAC', tier: 3, years: [2025] },
    ],
  },
  {
    playerKey: 'dwight-howard',
    stints: [
      { teamAbbr: 'ORL', tier: 1, years: [[2008, 2012]] },
      { teamAbbr: 'HOU', tier: 2, years: [2014] },
      { teamAbbr: 'ORL', tier: 3, years: [2007] },
      { teamAbbr: 'LAL', tier: 3, years: [2013] },
    ],
  },
  {
    playerKey: 'moses-malone',
    stints: [
      { teamAbbr: 'HOU', tier: 1, years: [1979, 1982] },
      { teamAbbr: 'PHI', tier: 1, years: [1983, 1985] },
      { teamAbbr: 'HOU', tier: 2, years: [1980, 1981] },
      { teamAbbr: 'PHI', tier: 2, years: [1984] },
      { teamAbbr: 'WAS', tier: 2, years: [1987] },
    ],
  },
  {
    playerKey: 'dwyane-wade',
    stints: [
      { teamAbbr: 'MIA', tier: 1, years: [2009, 2010] },
      { teamAbbr: 'MIA', tier: 2, years: [2005, 2006, 2011] },
      { teamAbbr: 'MIA', tier: 3, years: [2007, 2012, 2013] },
    ],
  },
  {
    playerKey: 'kawhi-leonard',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [2016, 2017] },
      { teamAbbr: 'LAC', tier: 1, years: [2021] },
      { teamAbbr: 'TOR', tier: 2, years: [2019] },
      { teamAbbr: 'LAC', tier: 2, years: [2020, 2024, 2026] },
    ],
  },
  {
    playerKey: 'damian-lillard',
    stints: [
      { teamAbbr: 'POR', tier: 1, years: [2018] },
      { teamAbbr: 'POR', tier: 2, years: [2016, [2019, 2021]] },
      { teamAbbr: 'POR', tier: 3, years: [2014, 2023] },
    ],
  },
  {
    playerKey: 'bill-sharman',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1956, 1959]] },
      { teamAbbr: 'BOS', tier: 2, years: [1953, 1955, 1960] },
    ],
  },
  {
    playerKey: 'allen-iverson',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [1999, 2001, 2005] },
      { teamAbbr: 'PHI', tier: 2, years: [2000, 2002, 2003] },
      { teamAbbr: 'PHI', tier: 3, years: [2006] },
    ],
  },
  {
    playerKey: 'scottie-pippen',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [[1994, 1996]] },
      { teamAbbr: 'CHI', tier: 2, years: [1992, 1997] },
      { teamAbbr: 'CHI', tier: 3, years: [1993, 1998] },
    ],
  },
  {
    playerKey: 'steve-nash',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [[2005, 2007]] },
      { teamAbbr: 'PHX', tier: 2, years: [2008, 2010] },
      { teamAbbr: 'DAL', tier: 3, years: [2002, 2003] },
    ],
  },
  {
    playerKey: 'tracy-mcgrady',
    stints: [
      { teamAbbr: 'ORL', tier: 1, years: [2002, 2003] },
      { teamAbbr: 'ORL', tier: 2, years: [2001, 2004] },
      { teamAbbr: 'HOU', tier: 2, years: [2007] },
      { teamAbbr: 'HOU', tier: 3, years: [2005, 2008] },
    ],
  },
  {
    playerKey: 'patrick-ewing',
    stints: [
      { teamAbbr: 'NYK', tier: 1, years: [1990] },
      { teamAbbr: 'NYK', tier: 2, years: [1988, 1989, [1991, 1993], 1997] },
    ],
  },
  {
    playerKey: 'dominique-wilkins',
    stints: [
      { teamAbbr: 'ATL', tier: 1, years: [1986] },
      { teamAbbr: 'ATL', tier: 2, years: [1987, 1988, 1991, 1993] },
      { teamAbbr: 'ATL', tier: 3, years: [1989, 1994] },
    ],
  },
  {
    playerKey: 'hal-greer',
    stints: [{ teamAbbr: 'PHI', tier: 2, years: [[1963, 1969]] }],
  },
  {
    playerKey: 'luka-doncic',
    stints: [
      { teamAbbr: 'DAL', tier: 1, years: [[2020, 2024]] },
      { teamAbbr: 'LAL', tier: 1, years: [2026] },
    ],
  },
  {
    playerKey: 'george-mikan',
    stints: [{ teamAbbr: 'LAL', tier: 1, years: [[1949, 1954]] }],
  },
  {
    playerKey: 'jason-kidd',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [[1999, 2001]] },
      { teamAbbr: 'BKN', tier: 1, years: [2002, 2004] },
      { teamAbbr: 'BKN', tier: 2, years: [2003] },
    ],
  },
  {
    playerKey: 'walt-frazier',
    stints: [
      { teamAbbr: 'NYK', tier: 1, years: [1970, 1972, 1974, 1975] },
      { teamAbbr: 'NYK', tier: 2, years: [1971, 1973] },
    ],
  },
  {
    playerKey: 'elvin-hayes',
    stints: [
      { teamAbbr: 'WAS', tier: 1, years: [1975, 1977, 1979] },
      { teamAbbr: 'WAS', tier: 2, years: [1973, 1974, 1976] },
    ],
  },
  {
    playerKey: 'paul-george',
    stints: [
      { teamAbbr: 'OKC', tier: 1, years: [2019] },
      { teamAbbr: 'IND', tier: 3, years: [2013, 2014, 2016] },
      { teamAbbr: 'OKC', tier: 3, years: [2018] },
      { teamAbbr: 'LAC', tier: 3, years: [2021] },
    ],
  },
  {
    playerKey: 'carmelo-anthony',
    stints: [
      { teamAbbr: 'DEN', tier: 2, years: [2010] },
      { teamAbbr: 'NYK', tier: 2, years: [2013] },
      { teamAbbr: 'DEN', tier: 3, years: [2006, 2007, 2009] },
      { teamAbbr: 'NYK', tier: 3, years: [2012] },
    ],
  },
  {
    playerKey: 'anthony-davis',
    stints: [
      { teamAbbr: 'NOP', tier: 1, years: [2015, 2017, 2018] },
      { teamAbbr: 'LAL', tier: 1, years: [2020] },
      { teamAbbr: 'LAL', tier: 2, years: [2024] },
    ],
  },
  {
    playerKey: 'jayson-tatum',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[2022, 2025]] },
      { teamAbbr: 'BOS', tier: 3, years: [2020] },
    ],
  },
  {
    playerKey: 'joel-embiid',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [2023] },
      { teamAbbr: 'PHI', tier: 2, years: [2018, 2019, 2021, 2022] },
    ],
  },
  {
    playerKey: 'jimmy-butler',
    stints: [
      { teamAbbr: 'MIA', tier: 2, years: [2023] },
      { teamAbbr: 'CHI', tier: 3, years: [2017] },
      { teamAbbr: 'MIN', tier: 3, years: [2018] },
      { teamAbbr: 'MIA', tier: 3, years: [2020, 2021] },
    ],
  },
  {
    playerKey: 'bob-davies',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [[1949, 1952]] },
      { teamAbbr: 'SAC', tier: 2, years: [1953] },
    ],
  },
  {
    playerKey: 'neil-johnston',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [[1953, 1956]] },
      { teamAbbr: 'GSW', tier: 2, years: [1957] },
    ],
  },
  {
    playerKey: 'isiah-thomas',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [[1984, 1986]] },
      { teamAbbr: 'DET', tier: 2, years: [1983, 1987] },
    ],
  },
  {
    playerKey: 'nate-archibald',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [1973, 1975, 1976] },
      { teamAbbr: 'SAC', tier: 2, years: [1972] },
      { teamAbbr: 'BOS', tier: 2, years: [1981] },
    ],
  },
  {
    playerKey: 'jerry-lucas',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [1965, 1966, 1968] },
      { teamAbbr: 'SAC', tier: 2, years: [1964, 1967] },
    ],
  },
  {
    playerKey: 'willis-reed',
    stints: [
      { teamAbbr: 'NYK', tier: 1, years: [1970] },
      { teamAbbr: 'NYK', tier: 2, years: [[1967, 1969], 1971] },
    ],
  },
  {
    playerKey: 'clyde-drexler',
    stints: [
      { teamAbbr: 'POR', tier: 1, years: [1992] },
      { teamAbbr: 'POR', tier: 2, years: [1988, 1991] },
      { teamAbbr: 'POR', tier: 3, years: [1990] },
      { teamAbbr: 'HOU', tier: 3, years: [1995] },
    ],
  },
  {
    playerKey: 'grant-hill',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [1997] },
      { teamAbbr: 'DET', tier: 2, years: [1996, [1998, 2000]] },
    ],
  },
  {
    playerKey: 'amare-stoudemire',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [2007] },
      { teamAbbr: 'PHX', tier: 2, years: [2005, 2008, 2010] },
      { teamAbbr: 'NYK', tier: 2, years: [2011] },
    ],
  },
  {
    playerKey: 'chris-webber',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [2001] },
      { teamAbbr: 'SAC', tier: 2, years: [1999, 2002, 2003] },
      { teamAbbr: 'SAC', tier: 3, years: [2000] },
    ],
  },
  {
    playerKey: 'sidney-moncrief',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [1983] },
      { teamAbbr: 'MIL', tier: 2, years: [1982, [1984, 1986]] },
    ],
  },
  {
    playerKey: 'tim-hardaway',
    stints: [
      { teamAbbr: 'MIA', tier: 1, years: [1997] },
      { teamAbbr: 'GSW', tier: 2, years: [1992] },
      { teamAbbr: 'MIA', tier: 2, years: [1998, 1999] },
      { teamAbbr: 'GSW', tier: 3, years: [1993] },
    ],
  },
  {
    playerKey: 'mitch-richmond',
    stints: [
      { teamAbbr: 'SAC', tier: 2, years: [1994, 1995, 1997] },
      { teamAbbr: 'SAC', tier: 3, years: [1996, 1998] },
    ],
  },
  {
    playerKey: 'ben-wallace',
    stints: [
      { teamAbbr: 'DET', tier: 2, years: [2003, 2004, 2006] },
      { teamAbbr: 'DET', tier: 3, years: [2002, 2005] },
    ],
  },
  {
    playerKey: 'blake-griffin',
    stints: [
      { teamAbbr: 'LAC', tier: 2, years: [[2012, 2014]] },
      { teamAbbr: 'LAC', tier: 3, years: [2015] },
      { teamAbbr: 'DET', tier: 3, years: [2019] },
    ],
  },
  {
    playerKey: 'kevin-johnson',
    stints: [
      { teamAbbr: 'PHX', tier: 2, years: [[1989, 1991], 1994] },
      { teamAbbr: 'PHX', tier: 3, years: [1992] },
    ],
  },
  {
    playerKey: 'yao-ming',
    stints: [
      { teamAbbr: 'HOU', tier: 2, years: [2007, 2009] },
      { teamAbbr: 'HOU', tier: 3, years: [2004, 2006, 2008] },
    ],
  },
  {
    playerKey: 'lamarcus-aldridge',
    stints: [
      { teamAbbr: 'POR', tier: 2, years: [2015] },
      { teamAbbr: 'SAS', tier: 2, years: [2018] },
      { teamAbbr: 'POR', tier: 3, years: [2011, 2014] },
      { teamAbbr: 'SAS', tier: 3, years: [2016] },
    ],
  },
  {
    playerKey: 'slater-martin',
    stints: [
      { teamAbbr: 'LAL', tier: 2, years: [1955, 1956] },
      { teamAbbr: 'ATL', tier: 2, years: [[1957, 1959]] },
    ],
  },
  {
    playerKey: 'artis-gilmore',
    stints: [{ teamAbbr: null, tier: 1, league: 'ABA', years: [[1972, 1976]] }],
  },
  {
    playerKey: 'mel-daniels',
    stints: [
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1968] },
      { teamAbbr: 'IND', tier: 1, league: 'ABA', years: [[1969, 1971]] },
      { teamAbbr: 'IND', tier: 2, league: 'ABA', years: [1973] },
    ],
  },
  {
    playerKey: 'dan-issel',
    stints: [
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1972] },
      { teamAbbr: null, tier: 2, league: 'ABA', years: [1971, 1973, 1974] },
      { teamAbbr: 'DEN', tier: 2, league: 'ABA', years: [1976] },
    ],
  },
  {
    playerKey: 'george-mcginnis',
    stints: [
      { teamAbbr: 'IND', tier: 2, league: 'ABA', years: [1973] },
      { teamAbbr: 'IND', tier: 1, league: 'ABA', years: [1974, 1975] },
      { teamAbbr: 'PHI', tier: 1, league: 'NBA', years: [1976] },
      { teamAbbr: 'PHI', tier: 2, league: 'NBA', years: [1977] },
    ],
  },
  {
    playerKey: 'spencer-haywood',
    stints: [
      { teamAbbr: 'DEN', tier: 1, league: 'ABA', years: [1970] },
      { teamAbbr: 'OKC', tier: 1, league: 'NBA', years: [1972, 1973] },
      { teamAbbr: 'OKC', tier: 2, league: 'NBA', years: [1974, 1975] },
    ],
  },
  {
    playerKey: 'billy-cunningham',
    stints: [
      { teamAbbr: 'PHI', tier: 1, league: 'NBA', years: [[1969, 1971]] },
      { teamAbbr: 'PHI', tier: 2, league: 'NBA', years: [1972] },
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1973] },
    ],
  },
  {
    playerKey: 'shai-gilgeous-alexander',
    stints: [{ teamAbbr: 'OKC', tier: 1, years: [[2023, 2026]] }],
  },
  {
    playerKey: 'rudy-gobert',
    stints: [
      { teamAbbr: 'UTA', tier: 2, years: [2017] },
      { teamAbbr: 'UTA', tier: 3, years: [[2019, 2021]] },
    ],
  },
  {
    playerKey: 'paul-arizin',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [1952, 1956, 1957] },
      { teamAbbr: 'GSW', tier: 2, years: [1959] },
    ],
  },
  {
    playerKey: 'ed-macauley',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1951, 1953]] },
      { teamAbbr: 'BOS', tier: 2, years: [1954] },
    ],
  },
  {
    playerKey: 'pete-maravich',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [1976, 1977] },
      { teamAbbr: 'ATL', tier: 2, years: [1973] },
      { teamAbbr: 'UTA', tier: 2, years: [1978] },
    ],
  },
  {
    playerKey: 'bernard-king',
    stints: [
      { teamAbbr: 'NYK', tier: 1, years: [1984, 1985] },
      { teamAbbr: 'GSW', tier: 2, years: [1982] },
      { teamAbbr: 'WAS', tier: 3, years: [1991] },
    ],
  },
  {
    playerKey: 'chris-mullin',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [1992] },
      { teamAbbr: 'GSW', tier: 2, years: [1989, 1991] },
      { teamAbbr: 'GSW', tier: 3, years: [1990] },
    ],
  },
  {
    playerKey: 'tom-heinsohn',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [[1961, 1964]] }],
  },
  {
    playerKey: 'tony-parker',
    stints: [
      { teamAbbr: 'SAS', tier: 2, years: [[2012, 2014]] },
      { teamAbbr: 'SAS', tier: 3, years: [2009] },
    ],
  },
  {
    playerKey: 'pau-gasol',
    stints: [
      { teamAbbr: 'LAL', tier: 2, years: [2011] },
      { teamAbbr: 'CHI', tier: 2, years: [2015] },
      { teamAbbr: 'LAL', tier: 3, years: [2009, 2010] },
    ],
  },
  {
    playerKey: 'paul-pierce',
    stints: [
      { teamAbbr: 'BOS', tier: 2, years: [2009] },
      { teamAbbr: 'BOS', tier: 3, years: [2002, 2003, 2008] },
    ],
  },
  {
    playerKey: 'louie-dampier',
    stints: [
      { teamAbbr: null, tier: 2, league: 'ABA', years: [[1968, 1970], 1974] },
    ],
  },
  {
    playerKey: 'jalen-brunson',
    stints: [{ teamAbbr: 'NYK', tier: 2, years: [[2024, 2026]] }],
  },
  {
    playerKey: 'donovan-mitchell',
    stints: [
      { teamAbbr: 'CLE', tier: 1, years: [2025] },
      { teamAbbr: 'CLE', tier: 2, years: [2023, 2026] },
    ],
  },
  {
    playerKey: 'karl-anthony-towns',
    stints: [
      { teamAbbr: 'MIN', tier: 3, years: [2018, 2022] },
      { teamAbbr: 'NYK', tier: 3, years: [2025] },
    ],
  },
  {
    playerKey: 'kyrie-irving',
    stints: [
      { teamAbbr: 'BOS', tier: 2, years: [2019] },
      { teamAbbr: 'CLE', tier: 3, years: [2015] },
      { teamAbbr: 'BKN', tier: 3, years: [2021] },
    ],
  },
  {
    playerKey: 'demar-derozan',
    stints: [
      { teamAbbr: 'TOR', tier: 2, years: [2018] },
      { teamAbbr: 'CHI', tier: 2, years: [2022] },
      { teamAbbr: 'TOR', tier: 3, years: [2017] },
    ],
  },
  {
    playerKey: 'deandre-jordan',
    stints: [
      { teamAbbr: 'LAC', tier: 1, years: [2016] },
      { teamAbbr: 'LAC', tier: 3, years: [2015, 2017] },
    ],
  },
  {
    playerKey: 'penny-hardaway',
    stints: [
      { teamAbbr: 'ORL', tier: 1, years: [1995, 1996] },
      { teamAbbr: 'ORL', tier: 3, years: [1997] },
    ],
  },
  {
    playerKey: 'dave-bing',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [1968, 1971] },
      { teamAbbr: 'DET', tier: 2, years: [1974] },
    ],
  },
  {
    playerKey: 'dave-cowens',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [1973, 1975, 1976] }],
  },
  {
    playerKey: 'alex-english',
    stints: [{ teamAbbr: 'DEN', tier: 2, years: [1982, 1983, 1986] }],
  },
  {
    playerKey: 'shawn-kemp',
    stints: [{ teamAbbr: 'OKC', tier: 2, years: [[1994, 1996]] }],
  },
  {
    playerKey: 'maurice-stokes',
    stints: [{ teamAbbr: 'SAC', tier: 2, years: [[1956, 1958]] }],
  },
  {
    playerKey: 'chauncey-billups',
    stints: [
      { teamAbbr: 'DET', tier: 2, years: [2006] },
      { teamAbbr: 'DET', tier: 3, years: [2007] },
      { teamAbbr: 'DEN', tier: 3, years: [2009] },
    ],
  },
  {
    playerKey: 'joe-dumars',
    stints: [
      { teamAbbr: 'DET', tier: 2, years: [1993] },
      { teamAbbr: 'DET', tier: 3, years: [1990, 1991] },
    ],
  },
  {
    playerKey: 'dikembe-mutombo',
    stints: [
      { teamAbbr: 'PHI', tier: 2, years: [2001] },
      { teamAbbr: 'ATL', tier: 3, years: [1998] },
      { teamAbbr: 'PHI', tier: 3, years: [2002] },
    ],
  },
  {
    playerKey: 'jermaine-oneal',
    stints: [
      { teamAbbr: 'IND', tier: 2, years: [2004] },
      { teamAbbr: 'IND', tier: 3, years: [2002, 2003] },
    ],
  },
  {
    playerKey: 'gilbert-arenas',
    stints: [
      { teamAbbr: 'WAS', tier: 2, years: [2007] },
      { teamAbbr: 'WAS', tier: 3, years: [2005, 2006] },
    ],
  },
  {
    playerKey: 'reggie-miller',
    stints: [{ teamAbbr: 'IND', tier: 3, years: [1995, 1996, 1998] }],
  },
  {
    playerKey: 'david-thompson',
    stints: [
      { teamAbbr: 'DEN', tier: 2, league: 'ABA', years: [1976] },
      { teamAbbr: 'DEN', tier: 1, league: 'NBA', years: [1977, 1978] },
    ],
  },
  {
    playerKey: 'connie-hawkins',
    stints: [
      { teamAbbr: null, tier: 1, league: 'ABA', years: [1968, 1969] },
      { teamAbbr: 'PHX', tier: 1, league: 'NBA', years: [1970] },
    ],
  },
  {
    playerKey: 'roger-brown',
    stints: [
      { teamAbbr: 'IND', tier: 1, league: 'ABA', years: [1971] },
      { teamAbbr: 'IND', tier: 2, league: 'ABA', years: [1968, 1970] },
    ],
  },
  {
    playerKey: 'anthony-edwards',
    stints: [{ teamAbbr: 'MIN', tier: 2, years: [2024, 2025] }],
  },
  {
    playerKey: 'jaylen-brown',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [2023, 2026] }],
  },
  {
    playerKey: 'cade-cunningham',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [2026] },
      { teamAbbr: 'DET', tier: 3, years: [2025] },
    ],
  },
  {
    playerKey: 'devin-booker',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [2022] },
      { teamAbbr: 'PHX', tier: 3, years: [2024] },
    ],
  },
  {
    playerKey: 'pascal-siakam',
    stints: [
      { teamAbbr: 'TOR', tier: 2, years: [2020] },
      { teamAbbr: 'TOR', tier: 3, years: [2022] },
    ],
  },
  {
    playerKey: 'julius-randle',
    stints: [
      { teamAbbr: 'NYK', tier: 2, years: [2021] },
      { teamAbbr: 'NYK', tier: 3, years: [2023] },
    ],
  },
  {
    playerKey: 'domantas-sabonis',
    stints: [{ teamAbbr: 'SAC', tier: 3, years: [2023, 2024] }],
  },
  {
    playerKey: 'tyrese-haliburton',
    stints: [{ teamAbbr: 'IND', tier: 3, years: [2024, 2025] }],
  },
  {
    playerKey: 'draymond-green',
    stints: [
      { teamAbbr: 'GSW', tier: 2, years: [2016] },
      { teamAbbr: 'GSW', tier: 3, years: [2017] },
    ],
  },
  {
    playerKey: 'klay-thompson',
    stints: [{ teamAbbr: 'GSW', tier: 3, years: [2015, 2016] }],
  },
  {
    playerKey: 'kevin-love',
    stints: [{ teamAbbr: 'MIN', tier: 2, years: [2012, 2014] }],
  },
  {
    playerKey: 'bob-mcadoo',
    stints: [
      { teamAbbr: 'LAC', tier: 1, years: [1975] },
      { teamAbbr: 'LAC', tier: 2, years: [1974] },
    ],
  },
  {
    playerKey: 'bill-walton',
    stints: [
      { teamAbbr: 'POR', tier: 1, years: [1978] },
      { teamAbbr: 'POR', tier: 2, years: [1977] },
    ],
  },
  {
    playerKey: 'dennis-johnson',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [1981] },
      { teamAbbr: 'OKC', tier: 2, years: [1980] },
    ],
  },
  {
    playerKey: 'alonzo-mourning',
    stints: [
      { teamAbbr: 'MIA', tier: 1, years: [1999] },
      { teamAbbr: 'MIA', tier: 2, years: [2000] },
    ],
  },
  {
    playerKey: 'marc-gasol',
    stints: [
      { teamAbbr: 'MEM', tier: 1, years: [2015] },
      { teamAbbr: 'MEM', tier: 2, years: [2013] },
    ],
  },
  {
    playerKey: 'adrian-dantley',
    stints: [{ teamAbbr: 'UTA', tier: 2, years: [1981, 1984] }],
  },
  {
    playerKey: 'walter-davis',
    stints: [{ teamAbbr: 'PHX', tier: 2, years: [1978, 1979] }],
  },
  {
    playerKey: 'jo-jo-white',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [1975, 1977] }],
  },
  {
    playerKey: 'tom-chambers',
    stints: [{ teamAbbr: 'PHX', tier: 2, years: [1989, 1990] }],
  },
  {
    playerKey: 'ray-allen',
    stints: [
      { teamAbbr: 'OKC', tier: 2, years: [2005] },
      { teamAbbr: 'MIL', tier: 3, years: [2001] },
    ],
  },
  {
    playerKey: 'vince-carter',
    stints: [
      { teamAbbr: 'TOR', tier: 2, years: [2001] },
      { teamAbbr: 'TOR', tier: 3, years: [2000] },
    ],
  },
  {
    playerKey: 'brandon-roy',
    stints: [
      { teamAbbr: 'POR', tier: 2, years: [2009] },
      { teamAbbr: 'POR', tier: 3, years: [2010] },
    ],
  },
  {
    playerKey: 'robert-parish',
    stints: [
      { teamAbbr: 'BOS', tier: 2, years: [1982] },
      { teamAbbr: 'BOS', tier: 3, years: [1989] },
    ],
  },
  {
    playerKey: 'glen-rice',
    stints: [
      { teamAbbr: 'CHA', tier: 2, years: [1997] },
      { teamAbbr: 'CHA', tier: 3, years: [1998] },
    ],
  },
  {
    playerKey: 'terry-cummings',
    stints: [
      { teamAbbr: 'MIL', tier: 2, years: [1985] },
      { teamAbbr: 'MIL', tier: 3, years: [1989] },
    ],
  },
  {
    playerKey: 'james-worthy',
    stints: [{ teamAbbr: 'LAL', tier: 3, years: [1990, 1991] }],
  },
  {
    playerKey: 'manu-ginobili',
    stints: [{ teamAbbr: 'SAS', tier: 3, years: [2008, 2011] }],
  },
  {
    playerKey: 'dennis-rodman',
    stints: [
      { teamAbbr: 'DET', tier: 3, years: [1992] },
      { teamAbbr: 'SAS', tier: 3, years: [1995] },
    ],
  },
  {
    playerKey: 'shawn-marion',
    stints: [{ teamAbbr: 'PHX', tier: 3, years: [2005, 2006] }],
  },
  {
    playerKey: 'derrick-coleman',
    stints: [{ teamAbbr: 'BKN', tier: 3, years: [1993, 1994] }],
  },
  {
    playerKey: 'zelmo-beaty',
    stints: [{ teamAbbr: null, tier: 2, league: 'ABA', years: [1972, 1973] }],
  },
  {
    playerKey: 'victor-wembanyama',
    stints: [{ teamAbbr: 'SAS', tier: 1, years: [2026] }],
  },
  {
    playerKey: 'evan-mobley',
    stints: [{ teamAbbr: 'CLE', tier: 2, years: [2025] }],
  },
  {
    playerKey: 'ja-morant',
    stints: [{ teamAbbr: 'MEM', tier: 2, years: [2022] }],
  },
  {
    playerKey: 'tyrese-maxey',
    stints: [{ teamAbbr: 'PHI', tier: 3, years: [2026] }],
  },
  {
    playerKey: 'jamal-murray',
    stints: [{ teamAbbr: 'DEN', tier: 3, years: [2026] }],
  },
  {
    playerKey: 'jalen-johnson',
    stints: [{ teamAbbr: 'ATL', tier: 3, years: [2026] }],
  },
  {
    playerKey: 'jalen-duren',
    stints: [{ teamAbbr: 'DET', tier: 3, years: [2026] }],
  },
  {
    playerKey: 'chet-holmgren',
    stints: [{ teamAbbr: 'OKC', tier: 3, years: [2026] }],
  },
  {
    playerKey: 'jalen-williams',
    stints: [{ teamAbbr: 'OKC', tier: 3, years: [2025] }],
  },
  {
    playerKey: 'deaaron-fox',
    stints: [{ teamAbbr: 'SAC', tier: 3, years: [2023] }],
  },
  {
    playerKey: 'trae-young',
    stints: [{ teamAbbr: 'ATL', tier: 3, years: [2022] }],
  },
  {
    playerKey: 'bradley-beal',
    stints: [{ teamAbbr: 'WAS', tier: 3, years: [2021] }],
  },
  {
    playerKey: 'ben-simmons',
    stints: [{ teamAbbr: 'PHI', tier: 3, years: [2020] }],
  },
  {
    playerKey: 'kyle-lowry',
    stints: [{ teamAbbr: 'TOR', tier: 3, years: [2016] }],
  },
  {
    playerKey: 'andre-drummond',
    stints: [{ teamAbbr: 'DET', tier: 3, years: [2016] }],
  },
  {
    playerKey: 'al-horford',
    stints: [{ teamAbbr: 'ATL', tier: 3, years: [2011] }],
  },
  {
    playerKey: 'derrick-rose',
    stints: [{ teamAbbr: 'CHI', tier: 1, years: [2011] }],
  },
  {
    playerKey: 'joakim-noah',
    stints: [{ teamAbbr: 'CHI', tier: 1, years: [2014] }],
  },
  {
    playerKey: 'wes-unseld',
    stints: [{ teamAbbr: 'WAS', tier: 1, years: [1969] }],
  },
  {
    playerKey: 'earl-monroe',
    stints: [{ teamAbbr: 'WAS', tier: 1, years: [1969] }],
  },
  {
    playerKey: 'kevin-mchale',
    stints: [{ teamAbbr: 'BOS', tier: 1, years: [1987] }],
  },
  {
    playerKey: 'warren-jabali',
    stints: [{ teamAbbr: 'DEN', tier: 1, league: 'ABA', years: [1973] }],
  },
  {
    playerKey: 'chris-bosh',
    stints: [{ teamAbbr: 'TOR', tier: 2, years: [2007] }],
  },
  {
    playerKey: 'phil-ford',
    stints: [{ teamAbbr: 'SAC', tier: 2, years: [1979] }],
  },
  {
    playerKey: 'ralph-sampson',
    stints: [{ teamAbbr: 'HOU', tier: 2, years: [1985] }],
  },
  {
    playerKey: 'buck-williams',
    stints: [{ teamAbbr: 'BKN', tier: 2, years: [1983] }],
  },
  {
    playerKey: 'alvin-robertson',
    stints: [{ teamAbbr: 'SAS', tier: 2, years: [1986] }],
  },
  {
    playerKey: 'elton-brand',
    stints: [{ teamAbbr: 'LAC', tier: 2, years: [2006] }],
  },
  {
    playerKey: 'larry-johnson',
    stints: [{ teamAbbr: 'CHA', tier: 2, years: [1993] }],
  },
  {
    playerKey: 'tyson-chandler',
    stints: [{ teamAbbr: 'NYK', tier: 3, years: [2012] }],
  },
  {
    playerKey: 'rajon-rondo',
    stints: [{ teamAbbr: 'BOS', tier: 3, years: [2012] }],
  },
  {
    playerKey: 'ron-artest',
    stints: [{ teamAbbr: 'IND', tier: 3, years: [2004] }],
  },
  {
    playerKey: 'zach-randolph',
    stints: [{ teamAbbr: 'MEM', tier: 3, years: [2011] }],
  },
  {
    playerKey: 'goran-dragic',
    stints: [{ teamAbbr: 'PHX', tier: 3, years: [2014] }],
  },
  {
    playerKey: 'victor-oladipo',
    stints: [{ teamAbbr: 'IND', tier: 3, years: [2018] }],
  },
  {
    playerKey: 'detlef-schrempf',
    stints: [{ teamAbbr: 'OKC', tier: 3, years: [1995] }],
  },
  {
    playerKey: 'dale-ellis',
    stints: [{ teamAbbr: 'OKC', tier: 3, years: [1989] }],
  },
  {
    playerKey: 'anthony-mason',
    stints: [{ teamAbbr: 'CHA', tier: 3, years: [1997] }],
  },
];

const TIER_TO_AWARD: Record<AllNbaTier, AwardType> = {
  1: 'ALL_NBA_1',
  2: 'ALL_NBA_2',
  3: 'ALL_NBA_3',
};

function expandYears(tokens: readonly YearToken[]): number[] {
  const result: number[] = [];
  for (const token of tokens) {
    if (typeof token === 'number') {
      result.push(token);
      continue;
    }
    const [start, end] = token;
    for (let y = start; y <= end; y++) {
      result.push(y);
    }
  }
  return result;
}

export const ALL_NBA_AWARDS: HistoryAwardSeed[] = ALL_NBA_CAREERS.flatMap(
  (career) =>
    career.stints.flatMap((stint) => {
      const league = stint.league ?? 'NBA';
      const awardType = TIER_TO_AWARD[stint.tier];
      const notes = league === 'ABA' ? `All-ABA ${stint.tier}.º Equipo` : null;

      return expandYears(stint.years).map((awardYear): HistoryAwardSeed => ({
        playerKey: career.playerKey,
        teamAbbr: stint.teamAbbr,
        awardType,
        awardYear,
        notes,
      }));
    }),
);
