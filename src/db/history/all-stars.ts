import type { HistoryAwardSeed, HistoryPlayerSeed } from './types';

type YearToken = number | readonly [number, number];

interface AllStarStint {
  teamAbbr: string | null;
  league?: 'NBA' | 'ABA';
  years: readonly YearToken[];
}

interface AllStarCareerSeed {
  playerKey: string;
  stints: readonly AllStarStint[];
}

export const ALL_STAR_EXTRA_PLAYERS: HistoryPlayerSeed[] = [
  {
    key: 'deni-avdija',
    firstName: 'Deni',
    lastName: 'Avdija',
    teamAbbr: 'POR',
    position: 'F',
    jerseyNumber: 8,
    isActive: true,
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
    key: 'yao-ming',
    firstName: 'Yao',
    lastName: 'Ming',
    teamAbbr: 'HOU',
    position: 'C',
    jerseyNumber: 11,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'shawn-kemp',
    firstName: 'Shawn',
    lastName: 'Kemp',
    teamAbbr: 'OKC',
    position: 'F',
    jerseyNumber: 40,
    isActive: false,
    era: 'NBA',
  },
];

const ALL_STAR_MVP_NOTES: Record<string, string> = {
  'NBA:2026:anthony-edwards': 'All-Star Game MVP',
  'NBA:2025:stephen-curry': 'All-Star Game MVP',
  'NBA:2024:damian-lillard': 'All-Star Game MVP',
  'NBA:2023:jayson-tatum': 'All-Star Game MVP (55 pts, récord histórico)',
  'NBA:2022:stephen-curry': 'All-Star Game MVP (16 triples)',
  'NBA:2021:giannis-antetokounmpo': 'All-Star Game MVP (16/16 TC)',
  'NBA:2020:kawhi-leonard': 'All-Star Game MVP (Primer Trofeo Kobe Bryant)',
  'NBA:2019:kevin-durant': 'All-Star Game MVP',
  'NBA:2018:lebron-james': 'All-Star Game MVP',
  'NBA:2017:anthony-davis': 'All-Star Game MVP (52 pts)',
  'NBA:2016:russell-westbrook': 'All-Star Game MVP',
  'NBA:2015:russell-westbrook': 'All-Star Game MVP',
  'NBA:2014:kyrie-irving': 'All-Star Game MVP',
  'NBA:2013:chris-paul': 'All-Star Game MVP',
  'NBA:2012:kevin-durant': 'All-Star Game MVP',
  'NBA:2011:kobe-bryant': 'All-Star Game MVP (4.º, récord compartido)',
  'NBA:2010:dwyane-wade': 'All-Star Game MVP',
  'NBA:2009:kobe-bryant': 'All-Star Game Co-MVP',
  'NBA:2009:shaquille-oneal': 'All-Star Game Co-MVP',
  'NBA:2008:lebron-james': 'All-Star Game MVP',
  'NBA:2007:kobe-bryant': 'All-Star Game MVP',
  'NBA:2006:lebron-james': 'All-Star Game MVP más joven (21 años)',
  'NBA:2005:allen-iverson': 'All-Star Game MVP',
  'NBA:2004:shaquille-oneal': 'All-Star Game MVP',
  'NBA:2003:kevin-garnett': 'All-Star Game MVP',
  'NBA:2002:kobe-bryant': 'All-Star Game MVP',
  'NBA:2001:allen-iverson': 'All-Star Game MVP',
  'NBA:2000:shaquille-oneal': 'All-Star Game Co-MVP',
  'NBA:2000:tim-duncan': 'All-Star Game Co-MVP',
  'NBA:1998:michael-jordan': 'All-Star Game MVP',
  'NBA:1997:glen-rice': 'All-Star Game MVP',
  'NBA:1996:michael-jordan': 'All-Star Game MVP',
  'NBA:1995:mitch-richmond': 'All-Star Game MVP',
  'NBA:1994:scottie-pippen': 'All-Star Game MVP',
  'NBA:1993:john-stockton': 'All-Star Game Co-MVP',
  'NBA:1993:karl-malone': 'All-Star Game Co-MVP',
  'NBA:1992:magic-johnson': 'All-Star Game MVP',
  'NBA:1991:charles-barkley': 'All-Star Game MVP',
  'NBA:1990:magic-johnson': 'All-Star Game MVP',
  'NBA:1989:karl-malone': 'All-Star Game MVP',
  'NBA:1988:michael-jordan': 'All-Star Game MVP',
  'NBA:1987:tom-chambers': 'All-Star Game MVP',
  'NBA:1986:isiah-thomas': 'All-Star Game MVP',
  'NBA:1985:ralph-sampson': 'All-Star Game MVP',
  'NBA:1984:isiah-thomas': 'All-Star Game MVP',
  'NBA:1983:julius-erving': 'All-Star Game MVP',
  'NBA:1982:larry-bird': 'All-Star Game MVP',
  'NBA:1981:nate-archibald': 'All-Star Game MVP',
  'NBA:1980:george-gervin': 'All-Star Game MVP',
  'NBA:1979:david-thompson': 'All-Star Game MVP',
  'NBA:1978:randy-smith': 'All-Star Game MVP',
  'NBA:1977:julius-erving': 'All-Star Game MVP',
  'NBA:1976:dave-bing': 'All-Star Game MVP',
  'NBA:1975:walt-frazier': 'All-Star Game MVP',
  'NBA:1974:bob-lanier': 'All-Star Game MVP',
  'NBA:1973:dave-cowens': 'All-Star Game MVP',
  'NBA:1972:jerry-west': 'All-Star Game MVP',
  'NBA:1971:lenny-wilkens': 'All-Star Game MVP',
  'NBA:1970:willis-reed': 'All-Star Game MVP',
  'NBA:1969:oscar-robertson': 'All-Star Game MVP',
  'NBA:1968:hal-greer': 'All-Star Game MVP',
  'NBA:1967:rick-barry': 'All-Star Game MVP',
  'NBA:1966:adrian-smith': 'All-Star Game MVP',
  'NBA:1965:jerry-lucas': 'All-Star Game MVP',
  'NBA:1964:oscar-robertson': 'All-Star Game MVP',
  'NBA:1963:bill-russell': 'All-Star Game MVP',
  'NBA:1962:bob-pettit': 'All-Star Game MVP (4.º, récord compartido)',
  'NBA:1961:oscar-robertson': 'All-Star Game MVP',
  'NBA:1960:wilt-chamberlain': 'All-Star Game MVP',
  'NBA:1959:elgin-baylor': 'All-Star Game Co-MVP',
  'NBA:1959:bob-pettit': 'All-Star Game Co-MVP',
  'NBA:1958:bob-pettit': 'All-Star Game MVP',
  'NBA:1957:bob-cousy': 'All-Star Game MVP',
  'NBA:1956:bob-pettit': 'All-Star Game MVP',
  'NBA:1955:bill-sharman': 'All-Star Game MVP',
  'NBA:1954:bob-cousy': 'All-Star Game MVP',
  'NBA:1953:george-mikan': 'All-Star Game MVP',
  'NBA:1952:paul-arizin': 'All-Star Game MVP',
  'NBA:1951:ed-macauley': 'Primer All-Star Game MVP de la historia',
  'ABA:1976:david-thompson': 'ABA All-Star Game MVP',
  'ABA:1975:freddie-lewis': 'ABA All-Star Game MVP',
  'ABA:1974:artis-gilmore': 'ABA All-Star Game MVP',
  'ABA:1973:warren-jabali': 'ABA All-Star Game MVP',
  'ABA:1972:dan-issel': 'ABA All-Star Game MVP',
  'ABA:1971:mel-daniels': 'ABA All-Star Game MVP',
  'ABA:1970:spencer-haywood': 'ABA All-Star Game MVP',
};

const ALL_STAR_CAREERS: AllStarCareerSeed[] = [
  {
    playerKey: 'lebron-james',
    stints: [
      { teamAbbr: 'CLE', years: [[2005, 2010]] },
      { teamAbbr: 'MIA', years: [[2011, 2014]] },
      { teamAbbr: 'CLE', years: [[2015, 2018]] },
      { teamAbbr: 'LAL', years: [[2019, 2026]] },
    ],
  },
  {
    playerKey: 'kareem-abdul-jabbar',
    stints: [
      { teamAbbr: 'MIL', years: [[1970, 1975]] },
      { teamAbbr: 'LAL', years: [1976, 1977, [1979, 1989]] },
    ],
  },
  {
    playerKey: 'kobe-bryant',
    stints: [{ teamAbbr: 'LAL', years: [1998, [2000, 2016]] }],
  },
  {
    playerKey: 'kevin-durant',
    stints: [
      { teamAbbr: 'OKC', years: [[2010, 2016]] },
      { teamAbbr: 'GSW', years: [[2017, 2019]] },
      { teamAbbr: 'BKN', years: [[2021, 2023]] },
      { teamAbbr: 'PHX', years: [2024, 2025] },
      { teamAbbr: 'HOU', years: [2026] },
    ],
  },
  {
    playerKey: 'julius-erving',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [1972, 1973] },
      { teamAbbr: 'BKN', league: 'ABA', years: [[1974, 1976]] },
      { teamAbbr: 'PHI', league: 'NBA', years: [[1977, 1987]] },
    ],
  },
  {
    playerKey: 'tim-duncan',
    stints: [{ teamAbbr: 'SAS', years: [1998, [2000, 2011], 2013, 2015] }],
  },
  {
    playerKey: 'kevin-garnett',
    stints: [
      { teamAbbr: 'MIN', years: [1997, 1998, [2000, 2007]] },
      { teamAbbr: 'BOS', years: [[2008, 2011], 2013] },
    ],
  },
  {
    playerKey: 'shaquille-oneal',
    stints: [
      { teamAbbr: 'ORL', years: [[1993, 1996]] },
      { teamAbbr: 'LAL', years: [1997, 1998, [2000, 2004]] },
      { teamAbbr: 'MIA', years: [[2005, 2007]] },
      { teamAbbr: 'PHX', years: [2009] },
    ],
  },
  {
    playerKey: 'michael-jordan',
    stints: [
      {
        teamAbbr: 'CHI',
        years: [
          [1985, 1993],
          [1996, 1998],
        ],
      },
      { teamAbbr: 'WAS', years: [2002, 2003] },
    ],
  },
  {
    playerKey: 'karl-malone',
    stints: [
      {
        teamAbbr: 'UTA',
        years: [
          [1988, 1998],
          [2000, 2002],
        ],
      },
    ],
  },
  {
    playerKey: 'dirk-nowitzki',
    stints: [{ teamAbbr: 'DAL', years: [[2002, 2012], 2014, 2015, 2019] }],
  },
  {
    playerKey: 'jerry-west',
    stints: [{ teamAbbr: 'LAL', years: [[1961, 1974]] }],
  },
  {
    playerKey: 'wilt-chamberlain',
    stints: [
      { teamAbbr: 'GSW', years: [[1960, 1965]] },
      { teamAbbr: 'PHI', years: [[1966, 1968]] },
      { teamAbbr: 'LAL', years: [1969, [1971, 1973]] },
    ],
  },
  {
    playerKey: 'bob-cousy',
    stints: [{ teamAbbr: 'BOS', years: [[1951, 1963]] }],
  },
  {
    playerKey: 'john-havlicek',
    stints: [{ teamAbbr: 'BOS', years: [[1966, 1978]] }],
  },
  {
    playerKey: 'dwyane-wade',
    stints: [{ teamAbbr: 'MIA', years: [[2005, 2016], 2019] }],
  },
  {
    playerKey: 'moses-malone',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [1975] },
      { teamAbbr: 'HOU', league: 'NBA', years: [[1978, 1982]] },
      { teamAbbr: 'PHI', league: 'NBA', years: [[1983, 1986]] },
      { teamAbbr: 'WAS', league: 'NBA', years: [1987, 1988] },
      { teamAbbr: 'ATL', league: 'NBA', years: [1989] },
    ],
  },
  {
    playerKey: 'stephen-curry',
    stints: [
      {
        teamAbbr: 'GSW',
        years: [
          [2014, 2019],
          [2021, 2026],
        ],
      },
    ],
  },
  {
    playerKey: 'chris-paul',
    stints: [
      { teamAbbr: 'NOP', years: [[2008, 2011]] },
      { teamAbbr: 'LAC', years: [[2012, 2016]] },
      { teamAbbr: 'OKC', years: [2020] },
      { teamAbbr: 'PHX', years: [2021, 2022] },
    ],
  },
  {
    playerKey: 'bill-russell',
    stints: [{ teamAbbr: 'BOS', years: [[1958, 1969]] }],
  },
  {
    playerKey: 'oscar-robertson',
    stints: [
      { teamAbbr: 'SAC', years: [[1961, 1970]] },
      { teamAbbr: 'MIL', years: [1971, 1972] },
    ],
  },
  {
    playerKey: 'magic-johnson',
    stints: [{ teamAbbr: 'LAL', years: [1980, [1982, 1992]] }],
  },
  {
    playerKey: 'larry-bird',
    stints: [
      {
        teamAbbr: 'BOS',
        years: [
          [1980, 1988],
          [1990, 1992],
        ],
      },
    ],
  },
  {
    playerKey: 'isiah-thomas',
    stints: [{ teamAbbr: 'DET', years: [[1982, 1993]] }],
  },
  {
    playerKey: 'hakeem-olajuwon',
    stints: [
      {
        teamAbbr: 'HOU',
        years: [
          [1985, 1990],
          [1992, 1997],
        ],
      },
    ],
  },
  {
    playerKey: 'george-gervin',
    stints: [
      { teamAbbr: 'SAS', league: 'ABA', years: [[1974, 1976]] },
      { teamAbbr: 'SAS', league: 'NBA', years: [[1977, 1985]] },
    ],
  },
  {
    playerKey: 'rick-barry',
    stints: [
      { teamAbbr: 'GSW', league: 'NBA', years: [1966, 1967] },
      { teamAbbr: null, league: 'ABA', years: [1969, 1970] },
      { teamAbbr: 'BKN', league: 'ABA', years: [1971, 1972] },
      { teamAbbr: 'GSW', league: 'NBA', years: [[1973, 1978]] },
    ],
  },
  {
    playerKey: 'elvin-hayes',
    stints: [
      { teamAbbr: 'HOU', years: [[1969, 1972]] },
      { teamAbbr: 'WAS', years: [[1973, 1980]] },
    ],
  },
  {
    playerKey: 'dolph-schayes',
    stints: [{ teamAbbr: 'PHI', years: [[1951, 1962]] }],
  },
  {
    playerKey: 'james-harden',
    stints: [
      { teamAbbr: 'HOU', years: [[2013, 2020]] },
      { teamAbbr: 'BKN', years: [2021, 2022] },
      { teamAbbr: 'LAC', years: [2025] },
    ],
  },
  {
    playerKey: 'bob-pettit',
    stints: [{ teamAbbr: 'ATL', years: [[1955, 1965]] }],
  },
  {
    playerKey: 'elgin-baylor',
    stints: [
      {
        teamAbbr: 'LAL',
        years: [
          [1959, 1965],
          [1967, 1970],
        ],
      },
    ],
  },
  {
    playerKey: 'charles-barkley',
    stints: [
      { teamAbbr: 'PHI', years: [[1987, 1992]] },
      { teamAbbr: 'PHX', years: [[1993, 1996]] },
      { teamAbbr: 'HOU', years: [1997] },
    ],
  },
  {
    playerKey: 'patrick-ewing',
    stints: [{ teamAbbr: 'NYK', years: [1986, [1988, 1997]] }],
  },
  {
    playerKey: 'allen-iverson',
    stints: [
      { teamAbbr: 'PHI', years: [[2000, 2006]] },
      { teamAbbr: 'DEN', years: [2007, 2008] },
      { teamAbbr: 'DET', years: [2009] },
      { teamAbbr: 'PHI', years: [2010] },
    ],
  },
  {
    playerKey: 'chris-bosh',
    stints: [
      { teamAbbr: 'TOR', years: [[2006, 2010]] },
      { teamAbbr: 'MIA', years: [[2011, 2016]] },
    ],
  },
  {
    playerKey: 'artis-gilmore',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [[1972, 1976]] },
      { teamAbbr: 'CHI', league: 'NBA', years: [1978, 1979, 1981, 1982] },
      { teamAbbr: 'SAS', league: 'NBA', years: [1983, 1986] },
    ],
  },
  {
    playerKey: 'giannis-antetokounmpo',
    stints: [{ teamAbbr: 'MIL', years: [[2017, 2026]] }],
  },
  {
    playerKey: 'anthony-davis',
    stints: [
      { teamAbbr: 'NOP', years: [[2014, 2019]] },
      { teamAbbr: 'LAL', years: [2020, 2021, 2024, 2025] },
    ],
  },
  {
    playerKey: 'carmelo-anthony',
    stints: [
      { teamAbbr: 'DEN', years: [2007, 2008, 2010, 2011] },
      { teamAbbr: 'NYK', years: [[2012, 2017]] },
    ],
  },
  {
    playerKey: 'john-stockton',
    stints: [{ teamAbbr: 'UTA', years: [[1989, 1997], 2000] }],
  },
  {
    playerKey: 'david-robinson',
    stints: [{ teamAbbr: 'SAS', years: [[1990, 1996], 1998, 2000, 2001] }],
  },
  {
    playerKey: 'clyde-drexler',
    stints: [
      { teamAbbr: 'POR', years: [1986, [1988, 1994]] },
      { teamAbbr: 'HOU', years: [1996, 1997] },
    ],
  },
  {
    playerKey: 'jason-kidd',
    stints: [
      { teamAbbr: 'DAL', years: [1996] },
      { teamAbbr: 'PHX', years: [1998, 2000, 2001] },
      { teamAbbr: 'BKN', years: [[2002, 2004], 2007, 2008] },
      { teamAbbr: 'DAL', years: [2010] },
    ],
  },
  {
    playerKey: 'ray-allen',
    stints: [
      { teamAbbr: 'MIL', years: [[2000, 2002]] },
      { teamAbbr: 'OKC', years: [[2004, 2007]] },
      { teamAbbr: 'BOS', years: [2008, 2009, 2011] },
    ],
  },
  {
    playerKey: 'paul-pierce',
    stints: [
      {
        teamAbbr: 'BOS',
        years: [
          [2002, 2006],
          [2008, 2012],
        ],
      },
    ],
  },
  {
    playerKey: 'hal-greer',
    stints: [{ teamAbbr: 'PHI', years: [[1961, 1970]] }],
  },
  {
    playerKey: 'paul-arizin',
    stints: [{ teamAbbr: 'GSW', years: [1951, 1952, [1955, 1962]] }],
  },
  {
    playerKey: 'russell-westbrook',
    stints: [
      {
        teamAbbr: 'OKC',
        years: [
          [2011, 2013],
          [2015, 2019],
        ],
      },
      { teamAbbr: 'HOU', years: [2020] },
    ],
  },
  {
    playerKey: 'kyrie-irving',
    stints: [
      { teamAbbr: 'CLE', years: [[2013, 2015], 2017] },
      { teamAbbr: 'BOS', years: [2018, 2019] },
      { teamAbbr: 'BKN', years: [2021, 2023] },
      { teamAbbr: 'DAL', years: [2025] },
    ],
  },
  {
    playerKey: 'damian-lillard',
    stints: [
      { teamAbbr: 'POR', years: [2014, 2015, [2018, 2021], 2023] },
      { teamAbbr: 'MIL', years: [2024, 2025] },
    ],
  },
  {
    playerKey: 'paul-george',
    stints: [
      { teamAbbr: 'IND', years: [2013, 2014, 2016, 2017] },
      { teamAbbr: 'OKC', years: [2018, 2019] },
      { teamAbbr: 'LAC', years: [2021, 2023, 2024] },
    ],
  },
  {
    playerKey: 'dominique-wilkins',
    stints: [{ teamAbbr: 'ATL', years: [[1986, 1994]] }],
  },
  {
    playerKey: 'gary-payton',
    stints: [
      {
        teamAbbr: 'OKC',
        years: [
          [1994, 1998],
          [2000, 2003],
        ],
      },
    ],
  },
  {
    playerKey: 'robert-parish',
    stints: [{ teamAbbr: 'BOS', years: [[1981, 1987], 1990, 1991] }],
  },
  {
    playerKey: 'lenny-wilkens',
    stints: [
      { teamAbbr: 'ATL', years: [[1963, 1965], 1967, 1968] },
      { teamAbbr: 'OKC', years: [[1969, 1971]] },
      { teamAbbr: 'CLE', years: [1973] },
    ],
  },
  {
    playerKey: 'nikola-jokic',
    stints: [{ teamAbbr: 'DEN', years: [[2019, 2026]] }],
  },
  {
    playerKey: 'dwight-howard',
    stints: [
      { teamAbbr: 'ORL', years: [[2007, 2012]] },
      { teamAbbr: 'LAL', years: [2013] },
      { teamAbbr: 'HOU', years: [2014] },
    ],
  },
  {
    playerKey: 'vince-carter',
    stints: [
      { teamAbbr: 'TOR', years: [[2000, 2004]] },
      { teamAbbr: 'BKN', years: [[2005, 2007]] },
    ],
  },
  {
    playerKey: 'steve-nash',
    stints: [
      { teamAbbr: 'DAL', years: [2002, 2003] },
      { teamAbbr: 'PHX', years: [[2005, 2008], 2010, 2012] },
    ],
  },
  {
    playerKey: 'dikembe-mutombo',
    stints: [
      { teamAbbr: 'DEN', years: [1992, 1995, 1996] },
      { teamAbbr: 'ATL', years: [1997, 1998, 2000] },
      { teamAbbr: 'PHI', years: [2001, 2002] },
    ],
  },
  {
    playerKey: 'dave-cowens',
    stints: [{ teamAbbr: 'BOS', years: [[1972, 1978], 1980] }],
  },
  {
    playerKey: 'bill-sharman',
    stints: [{ teamAbbr: 'BOS', years: [[1953, 1960]] }],
  },
  {
    playerKey: 'bob-lanier',
    stints: [
      {
        teamAbbr: 'DET',
        years: [
          [1972, 1975],
          [1977, 1979],
        ],
      },
      { teamAbbr: 'MIL', years: [1982] },
    ],
  },
  {
    playerKey: 'alex-english',
    stints: [{ teamAbbr: 'DEN', years: [[1982, 1989]] }],
  },
  {
    playerKey: 'yao-ming',
    stints: [{ teamAbbr: 'HOU', years: [[2003, 2009], 2011] }],
  },
  {
    playerKey: 'kawhi-leonard',
    stints: [
      { teamAbbr: 'SAS', years: [2016, 2017] },
      { teamAbbr: 'TOR', years: [2019] },
      { teamAbbr: 'LAC', years: [2020, 2021, 2024, 2026] },
    ],
  },
  {
    playerKey: 'joel-embiid',
    stints: [{ teamAbbr: 'PHI', years: [[2018, 2024]] }],
  },
  {
    playerKey: 'donovan-mitchell',
    stints: [
      { teamAbbr: 'UTA', years: [[2020, 2022]] },
      { teamAbbr: 'CLE', years: [[2023, 2026]] },
    ],
  },
  {
    playerKey: 'scottie-pippen',
    stints: [{ teamAbbr: 'CHI', years: [1990, [1992, 1997]] }],
  },
  {
    playerKey: 'walt-frazier',
    stints: [{ teamAbbr: 'NYK', years: [[1970, 1976]] }],
  },
  {
    playerKey: 'willis-reed',
    stints: [{ teamAbbr: 'NYK', years: [[1965, 1971]] }],
  },
  {
    playerKey: 'james-worthy',
    stints: [{ teamAbbr: 'LAL', years: [[1986, 1992]] }],
  },
  {
    playerKey: 'grant-hill',
    stints: [
      { teamAbbr: 'DET', years: [[1995, 1998], 2000] },
      { teamAbbr: 'ORL', years: [2001, 2005] },
    ],
  },
  {
    playerKey: 'tracy-mcgrady',
    stints: [
      { teamAbbr: 'ORL', years: [[2001, 2004]] },
      { teamAbbr: 'HOU', years: [[2005, 2007]] },
    ],
  },
  {
    playerKey: 'alonzo-mourning',
    stints: [
      { teamAbbr: 'CHA', years: [1994, 1995] },
      { teamAbbr: 'MIA', years: [1996, 1997, [2000, 2002]] },
    ],
  },
  {
    playerKey: 'kevin-mchale',
    stints: [{ teamAbbr: 'BOS', years: [1984, [1986, 1991]] }],
  },
  {
    playerKey: 'jo-jo-white',
    stints: [{ teamAbbr: 'BOS', years: [[1971, 1977]] }],
  },
  {
    playerKey: 'nate-thurmond',
    stints: [{ teamAbbr: 'GSW', years: [[1965, 1968], 1970, 1973, 1974] }],
  },
  {
    playerKey: 'jerry-lucas',
    stints: [
      { teamAbbr: 'SAC', years: [[1964, 1969]] },
      { teamAbbr: 'GSW', years: [1971] },
    ],
  },
  {
    playerKey: 'dave-bing',
    stints: [
      { teamAbbr: 'DET', years: [1968, 1969, 1971, [1973, 1975]] },
      { teamAbbr: 'WAS', years: [1976] },
    ],
  },
  {
    playerKey: 'ed-macauley',
    stints: [
      { teamAbbr: 'BOS', years: [[1951, 1956]] },
      { teamAbbr: 'ATL', years: [1957] },
    ],
  },
  {
    playerKey: 'mel-daniels',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [1968] },
      { teamAbbr: 'IND', league: 'ABA', years: [[1969, 1974]] },
    ],
  },
  {
    playerKey: 'dan-issel',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [[1971, 1975]] },
      { teamAbbr: 'DEN', league: 'ABA', years: [1976] },
      { teamAbbr: 'DEN', league: 'NBA', years: [1977] },
    ],
  },
  {
    playerKey: 'louie-dampier',
    stints: [
      {
        teamAbbr: null,
        league: 'ABA',
        years: [
          [1968, 1970],
          [1972, 1975],
        ],
      },
    ],
  },
  {
    playerKey: 'luka-doncic',
    stints: [
      { teamAbbr: 'DAL', years: [[2020, 2024]] },
      { teamAbbr: 'LAL', years: [2026] },
    ],
  },
  {
    playerKey: 'jayson-tatum',
    stints: [{ teamAbbr: 'BOS', years: [[2020, 2025]] }],
  },
  {
    playerKey: 'karl-anthony-towns',
    stints: [
      { teamAbbr: 'MIN', years: [2018, 2019, 2022, 2024] },
      { teamAbbr: 'NYK', years: [2025, 2026] },
    ],
  },
  {
    playerKey: 'jimmy-butler',
    stints: [
      { teamAbbr: 'CHI', years: [[2015, 2017]] },
      { teamAbbr: 'MIN', years: [2018] },
      { teamAbbr: 'MIA', years: [2020, 2022] },
    ],
  },
  {
    playerKey: 'demar-derozan',
    stints: [
      { teamAbbr: 'TOR', years: [2014, [2016, 2018]] },
      { teamAbbr: 'CHI', years: [2022, 2023] },
    ],
  },
  {
    playerKey: 'kyle-lowry',
    stints: [{ teamAbbr: 'TOR', years: [[2015, 2020]] }],
  },
  {
    playerKey: 'tony-parker',
    stints: [{ teamAbbr: 'SAS', years: [2006, 2007, 2009, [2012, 2014]] }],
  },
  {
    playerKey: 'pau-gasol',
    stints: [
      { teamAbbr: 'MEM', years: [2006] },
      { teamAbbr: 'LAL', years: [[2009, 2011]] },
      { teamAbbr: 'CHI', years: [2015, 2016] },
    ],
  },
  {
    playerKey: 'amare-stoudemire',
    stints: [
      { teamAbbr: 'PHX', years: [2005, [2007, 2010]] },
      { teamAbbr: 'NYK', years: [2011] },
    ],
  },
  {
    playerKey: 'blake-griffin',
    stints: [
      { teamAbbr: 'LAC', years: [[2011, 2015]] },
      { teamAbbr: 'DET', years: [2019] },
    ],
  },
  {
    playerKey: 'joe-dumars',
    stints: [{ teamAbbr: 'DET', years: [[1990, 1993], 1995, 1997] }],
  },
  {
    playerKey: 'mitch-richmond',
    stints: [{ teamAbbr: 'SAC', years: [[1993, 1998]] }],
  },
  {
    playerKey: 'jermaine-oneal',
    stints: [{ teamAbbr: 'IND', years: [[2002, 2007]] }],
  },
  {
    playerKey: 'shawn-kemp',
    stints: [{ teamAbbr: 'OKC', years: [[1993, 1998]] }],
  },
  {
    playerKey: 'george-mcginnis',
    stints: [
      { teamAbbr: 'IND', league: 'ABA', years: [[1973, 1975]] },
      { teamAbbr: 'PHI', league: 'NBA', years: [1976, 1977] },
      { teamAbbr: 'DEN', league: 'NBA', years: [1979] },
    ],
  },
  {
    playerKey: 'nate-archibald',
    stints: [
      { teamAbbr: 'SAC', years: [1973, 1975, 1976] },
      { teamAbbr: 'BOS', years: [[1980, 1982]] },
    ],
  },
  {
    playerKey: 'adrian-dantley',
    stints: [
      {
        teamAbbr: 'UTA',
        years: [
          [1980, 1982],
          [1984, 1986],
        ],
      },
    ],
  },
  {
    playerKey: 'walter-davis',
    stints: [{ teamAbbr: 'PHX', years: [[1978, 1981], 1984, 1987] }],
  },
  {
    playerKey: 'tom-heinsohn',
    stints: [{ teamAbbr: 'BOS', years: [1957, [1961, 1965]] }],
  },
  {
    playerKey: 'klay-thompson',
    stints: [{ teamAbbr: 'GSW', years: [[2015, 2019]] }],
  },
  {
    playerKey: 'devin-booker',
    stints: [{ teamAbbr: 'PHX', years: [[2020, 2022], 2024, 2026] }],
  },
  {
    playerKey: 'jaylen-brown',
    stints: [{ teamAbbr: 'BOS', years: [2021, [2023, 2026]] }],
  },
  {
    playerKey: 'al-horford',
    stints: [
      { teamAbbr: 'ATL', years: [2010, 2011, 2015, 2016] },
      { teamAbbr: 'BOS', years: [2018] },
    ],
  },
  {
    playerKey: 'kevin-love',
    stints: [
      { teamAbbr: 'MIN', years: [2011, 2012, 2014] },
      { teamAbbr: 'CLE', years: [2017, 2018] },
    ],
  },
  {
    playerKey: 'reggie-miller',
    stints: [{ teamAbbr: 'IND', years: [1990, 1995, 1996, 1998, 2000] }],
  },
  {
    playerKey: 'chauncey-billups',
    stints: [
      { teamAbbr: 'DET', years: [[2006, 2008]] },
      { teamAbbr: 'DEN', years: [2009, 2010] },
    ],
  },
  {
    playerKey: 'chris-mullin',
    stints: [{ teamAbbr: 'GSW', years: [[1989, 1993]] }],
  },
  {
    playerKey: 'chris-webber',
    stints: [
      { teamAbbr: 'WAS', years: [1997] },
      { teamAbbr: 'SAC', years: [[2000, 2003]] },
    ],
  },
  {
    playerKey: 'bob-mcadoo',
    stints: [
      { teamAbbr: 'LAC', years: [[1974, 1976]] },
      { teamAbbr: 'NYK', years: [1977, 1978] },
    ],
  },
  {
    playerKey: 'dennis-johnson',
    stints: [
      { teamAbbr: 'OKC', years: [1979, 1980] },
      { teamAbbr: 'PHX', years: [1981, 1982] },
      { teamAbbr: 'BOS', years: [1985] },
    ],
  },
  {
    playerKey: 'sidney-moncrief',
    stints: [{ teamAbbr: 'MIL', years: [[1982, 1986]] }],
  },
  {
    playerKey: 'wes-unseld',
    stints: [{ teamAbbr: 'WAS', years: [1969, [1971, 1973], 1975] }],
  },
  {
    playerKey: 'david-thompson',
    stints: [
      { teamAbbr: 'DEN', league: 'ABA', years: [1976] },
      { teamAbbr: 'DEN', league: 'NBA', years: [[1977, 1979], 1983] },
    ],
  },
  {
    playerKey: 'connie-hawkins',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [1968] },
      { teamAbbr: 'PHX', league: 'NBA', years: [[1970, 1973]] },
    ],
  },
  {
    playerKey: 'zelmo-beaty',
    stints: [
      { teamAbbr: 'ATL', league: 'NBA', years: [1966, 1968] },
      { teamAbbr: null, league: 'ABA', years: [[1971, 1973]] },
    ],
  },
  {
    playerKey: 'spencer-haywood',
    stints: [
      { teamAbbr: 'DEN', league: 'ABA', years: [1970] },
      { teamAbbr: 'OKC', league: 'NBA', years: [[1972, 1975]] },
    ],
  },
  {
    playerKey: 'billy-cunningham',
    stints: [
      { teamAbbr: 'PHI', league: 'NBA', years: [[1969, 1972]] },
      { teamAbbr: null, league: 'ABA', years: [1973] },
    ],
  },
  {
    playerKey: 'shai-gilgeous-alexander',
    stints: [{ teamAbbr: 'OKC', years: [[2023, 2026]] }],
  },
  {
    playerKey: 'anthony-edwards',
    stints: [{ teamAbbr: 'MIN', years: [[2023, 2026]] }],
  },
  {
    playerKey: 'draymond-green',
    stints: [{ teamAbbr: 'GSW', years: [[2016, 2018], 2022] }],
  },
  {
    playerKey: 'pascal-siakam',
    stints: [
      { teamAbbr: 'TOR', years: [2020, 2023] },
      { teamAbbr: 'IND', years: [2025, 2026] },
    ],
  },
  {
    playerKey: 'trae-young',
    stints: [{ teamAbbr: 'ATL', years: [2020, 2022, 2024, 2025] }],
  },
  {
    playerKey: 'ben-wallace',
    stints: [{ teamAbbr: 'DET', years: [[2003, 2006]] }],
  },
  {
    playerKey: 'george-mikan',
    stints: [{ teamAbbr: 'LAL', years: [[1951, 1954]] }],
  },
  {
    playerKey: 'rajon-rondo',
    stints: [{ teamAbbr: 'BOS', years: [[2010, 2013]] }],
  },
  {
    playerKey: 'shawn-marion',
    stints: [{ teamAbbr: 'PHX', years: [2003, [2005, 2007]] }],
  },
  {
    playerKey: 'rasheed-wallace',
    stints: [
      { teamAbbr: 'POR', years: [2000, 2001] },
      { teamAbbr: 'DET', years: [2006, 2008] },
    ],
  },
  {
    playerKey: 'tom-chambers',
    stints: [
      { teamAbbr: 'OKC', years: [1987] },
      { teamAbbr: 'PHX', years: [[1989, 1991]] },
    ],
  },
  {
    playerKey: 'ralph-sampson',
    stints: [{ teamAbbr: 'HOU', years: [[1984, 1987]] }],
  },
  {
    playerKey: 'roger-brown',
    stints: [{ teamAbbr: 'IND', league: 'ABA', years: [1968, [1970, 1972]] }],
  },
  {
    playerKey: 'freddie-lewis',
    stints: [
      { teamAbbr: 'IND', league: 'ABA', years: [1968, 1970, 1972] },
      { teamAbbr: null, league: 'ABA', years: [1975] },
    ],
  },
  {
    playerKey: 'warren-jabali',
    stints: [
      { teamAbbr: null, league: 'ABA', years: [1970, 1972] },
      { teamAbbr: 'DEN', league: 'ABA', years: [1973, 1974] },
    ],
  },
  {
    playerKey: 'jalen-brunson',
    stints: [{ teamAbbr: 'NYK', years: [[2024, 2026]] }],
  },
  {
    playerKey: 'rudy-gobert',
    stints: [{ teamAbbr: 'UTA', years: [[2020, 2022]] }],
  },
  {
    playerKey: 'bam-adebayo',
    stints: [{ teamAbbr: 'MIA', years: [2020, 2023, 2024] }],
  },
  {
    playerKey: 'domantas-sabonis',
    stints: [
      { teamAbbr: 'IND', years: [2020, 2021] },
      { teamAbbr: 'SAC', years: [2023] },
    ],
  },
  {
    playerKey: 'julius-randle',
    stints: [{ teamAbbr: 'NYK', years: [2021, 2023, 2024] }],
  },
  {
    playerKey: 'khris-middleton',
    stints: [{ teamAbbr: 'MIL', years: [2019, 2020, 2022] }],
  },
  {
    playerKey: 'bradley-beal',
    stints: [{ teamAbbr: 'WAS', years: [2018, 2019, 2021] }],
  },
  {
    playerKey: 'ben-simmons',
    stints: [{ teamAbbr: 'PHI', years: [[2019, 2021]] }],
  },
  {
    playerKey: 'derrick-rose',
    stints: [{ teamAbbr: 'CHI', years: [[2010, 2012]] }],
  },
  {
    playerKey: 'marc-gasol',
    stints: [{ teamAbbr: 'MEM', years: [2012, 2015, 2017] }],
  },
  {
    playerKey: 'gilbert-arenas',
    stints: [{ teamAbbr: 'WAS', years: [[2005, 2007]] }],
  },
  {
    playerKey: 'brandon-roy',
    stints: [{ teamAbbr: 'POR', years: [[2008, 2010]] }],
  },
  {
    playerKey: 'richard-hamilton',
    stints: [{ teamAbbr: 'DET', years: [[2006, 2008]] }],
  },
  {
    playerKey: 'glen-rice',
    stints: [{ teamAbbr: 'CHA', years: [[1996, 1998]] }],
  },
  {
    playerKey: 'kevin-johnson',
    stints: [{ teamAbbr: 'PHX', years: [1990, 1991, 1994] }],
  },
  {
    playerKey: 'victor-wembanyama',
    stints: [{ teamAbbr: 'SAS', years: [2025, 2026] }],
  },
  {
    playerKey: 'cade-cunningham',
    stints: [{ teamAbbr: 'DET', years: [2025, 2026] }],
  },
  {
    playerKey: 'tyrese-maxey',
    stints: [{ teamAbbr: 'PHI', years: [2024, 2026] }],
  },
  {
    playerKey: 'scottie-barnes',
    stints: [{ teamAbbr: 'TOR', years: [2024, 2026] }],
  },
  {
    playerKey: 'jaren-jackson-jr',
    stints: [{ teamAbbr: 'MEM', years: [2023, 2025] }],
  },
  {
    playerKey: 'tyrese-haliburton',
    stints: [{ teamAbbr: 'IND', years: [2023, 2024] }],
  },
  {
    playerKey: 'ja-morant',
    stints: [{ teamAbbr: 'MEM', years: [2022, 2023] }],
  },
  {
    playerKey: 'deaaron-fox',
    stints: [
      { teamAbbr: 'SAC', years: [2023] },
      { teamAbbr: 'SAS', years: [2026] },
    ],
  },
  {
    playerKey: 'alperen-sengun',
    stints: [{ teamAbbr: 'HOU', years: [2025, 2026] }],
  },
  {
    playerKey: 'brandon-ingram',
    stints: [
      { teamAbbr: 'NOP', years: [2020] },
      { teamAbbr: 'TOR', years: [2026] },
    ],
  },
  {
    playerKey: 'zion-williamson',
    stints: [{ teamAbbr: 'NOP', years: [2021, 2023] }],
  },
  {
    playerKey: 'darius-garland',
    stints: [{ teamAbbr: 'CLE', years: [2022, 2025] }],
  },
  {
    playerKey: 'zach-lavine',
    stints: [{ teamAbbr: 'CHI', years: [2021, 2022] }],
  },
  {
    playerKey: 'jrue-holiday',
    stints: [
      { teamAbbr: 'PHI', years: [2013] },
      { teamAbbr: 'MIL', years: [2023] },
    ],
  },
  {
    playerKey: 'nikola-vucevic',
    stints: [{ teamAbbr: 'ORL', years: [2019, 2021] }],
  },
  {
    playerKey: 'andre-drummond',
    stints: [{ teamAbbr: 'DET', years: [2016, 2018] }],
  },
  {
    playerKey: 'manu-ginobili',
    stints: [{ teamAbbr: 'SAS', years: [2005, 2011] }],
  },
  {
    playerKey: 'dennis-rodman',
    stints: [{ teamAbbr: 'DET', years: [1990, 1992] }],
  },
  {
    playerKey: 'bill-walton',
    stints: [{ teamAbbr: 'POR', years: [1977, 1978] }],
  },
  {
    playerKey: 'victor-oladipo',
    stints: [{ teamAbbr: 'IND', years: [2018, 2019] }],
  },
  {
    playerKey: 'zach-randolph',
    stints: [{ teamAbbr: 'MEM', years: [2010, 2013] }],
  },
  {
    playerKey: 'randy-smith',
    stints: [{ teamAbbr: 'LAC', years: [1976, 1978] }],
  },
  { playerKey: 'evan-mobley', stints: [{ teamAbbr: 'CLE', years: [2025] }] },
  { playerKey: 'chet-holmgren', stints: [{ teamAbbr: 'OKC', years: [2026] }] },
  { playerKey: 'jalen-williams', stints: [{ teamAbbr: 'OKC', years: [2025] }] },
  { playerKey: 'jamal-murray', stints: [{ teamAbbr: 'DEN', years: [2026] }] },
  { playerKey: 'paolo-banchero', stints: [{ teamAbbr: 'ORL', years: [2024] }] },
  { playerKey: 'jalen-duren', stints: [{ teamAbbr: 'DET', years: [2026] }] },
  { playerKey: 'jalen-johnson', stints: [{ teamAbbr: 'ATL', years: [2026] }] },
  { playerKey: 'deni-avdija', stints: [{ teamAbbr: 'POR', years: [2026] }] },
  { playerKey: 'norman-powell', stints: [{ teamAbbr: 'MIA', years: [2026] }] },
  { playerKey: 'tyler-herro', stints: [{ teamAbbr: 'MIA', years: [2025] }] },
  {
    playerKey: 'lauri-markkanen',
    stints: [{ teamAbbr: 'UTA', years: [2023] }],
  },
  { playerKey: 'lamelo-ball', stints: [{ teamAbbr: 'CHA', years: [2022] }] },
  { playerKey: 'jarrett-allen', stints: [{ teamAbbr: 'CLE', years: [2022] }] },
  { playerKey: 'andrew-wiggins', stints: [{ teamAbbr: 'GSW', years: [2022] }] },
  { playerKey: 'fred-vanvleet', stints: [{ teamAbbr: 'TOR', years: [2022] }] },
  {
    playerKey: 'dejounte-murray',
    stints: [{ teamAbbr: 'SAS', years: [2022] }],
  },
  { playerKey: 'mike-conley', stints: [{ teamAbbr: 'UTA', years: [2021] }] },
  {
    playerKey: 'dangelo-russell',
    stints: [{ teamAbbr: 'BKN', years: [2019] }],
  },
  {
    playerKey: 'kristaps-porzingis',
    stints: [{ teamAbbr: 'NYK', years: [2018] }],
  },
  { playerKey: 'deandre-jordan', stints: [{ teamAbbr: 'LAC', years: [2017] }] },
  { playerKey: 'brook-lopez', stints: [{ teamAbbr: 'BKN', years: [2013] }] },
  { playerKey: 'adrian-smith', stints: [{ teamAbbr: 'SAC', years: [1966] }] },
];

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

export const ALL_STAR_AWARDS: HistoryAwardSeed[] = ALL_STAR_CAREERS.flatMap(
  (career) =>
    career.stints.flatMap((stint) => {
      const league = stint.league ?? 'NBA';
      return expandYears(stint.years).map((awardYear): HistoryAwardSeed => {
        const mvpNote =
          ALL_STAR_MVP_NOTES[`${league}:${awardYear}:${career.playerKey}`];
        const notes = mvpNote ?? (league === 'ABA' ? 'ABA All-Star' : null);

        return {
          playerKey: career.playerKey,
          teamAbbr: stint.teamAbbr,
          awardType: 'ALL_STAR',
          awardYear,
          notes,
        };
      });
    }),
);
