import type { AwardType } from '../schema';
import type { HistoryAwardSeed, HistoryPlayerSeed } from './types';

type YearToken = number | readonly [number, number];
type AllDefTier = 1 | 2;

interface AllDefStint {
  teamAbbr: string | null;
  tier: AllDefTier;
  league?: 'NBA' | 'ABA';
  years: readonly YearToken[];
}

interface AllDefCareerSeed {
  playerKey: string;
  stints: readonly AllDefStint[];
}

export const ALL_DEFENSIVE_EXTRA_PLAYERS: HistoryPlayerSeed[] = [
  {
    key: 'norm-van-lier',
    firstName: 'Norm',
    lastName: 'Van Lier',
    teamAbbr: 'CHI',
    position: 'G',
    jerseyNumber: 2,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'jerry-sloan',
    firstName: 'Jerry',
    lastName: 'Sloan',
    teamAbbr: 'CHI',
    position: 'G',
    jerseyNumber: 4,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'tony-allen',
    firstName: 'Tony',
    lastName: 'Allen',
    teamAbbr: 'MEM',
    position: 'G',
    jerseyNumber: 9,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'don-buse',
    firstName: 'Don',
    lastName: 'Buse',
    teamAbbr: 'IND',
    position: 'G',
    jerseyNumber: 10,
    isActive: false,
    era: 'BOTH',
  },
  {
    key: 'dan-roundfield',
    firstName: 'Dan',
    lastName: 'Roundfield',
    teamAbbr: 'ATL',
    position: 'F',
    jerseyNumber: 32,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'doug-christie',
    firstName: 'Doug',
    lastName: 'Christie',
    teamAbbr: 'SAC',
    position: 'G',
    jerseyNumber: 13,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'serge-ibaka',
    firstName: 'Serge',
    lastName: 'Ibaka',
    teamAbbr: 'OKC',
    position: 'F',
    jerseyNumber: 9,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'andrei-kirilenko',
    firstName: 'Andrei',
    lastName: 'Kirilenko',
    teamAbbr: 'UTA',
    position: 'F',
    jerseyNumber: 47,
    isActive: false,
    era: 'NBA',
  },
  {
    key: 'paul-pressey',
    firstName: 'Paul',
    lastName: 'Pressey',
    teamAbbr: 'MIL',
    position: 'F',
    jerseyNumber: 25,
    isActive: false,
    era: 'NBA',
  },
];

const ALL_DEFENSIVE_CAREERS: AllDefCareerSeed[] = [
  {
    playerKey: 'tim-duncan',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [[1999, 2003], 2005, 2007, 2008] },
      {
        teamAbbr: 'SAS',
        tier: 2,
        years: [1998, 2004, 2006, 2009, 2010, 2013, 2015],
      },
    ],
  },
  {
    playerKey: 'kobe-bryant',
    stints: [
      { teamAbbr: 'LAL', tier: 1, years: [2000, 2003, 2004, [2006, 2011]] },
      { teamAbbr: 'LAL', tier: 2, years: [2001, 2002, 2012] },
    ],
  },
  {
    playerKey: 'kevin-garnett',
    stints: [
      { teamAbbr: 'MIN', tier: 1, years: [[2000, 2005]] },
      { teamAbbr: 'BOS', tier: 1, years: [2008, 2009, 2011] },
      { teamAbbr: 'MIN', tier: 2, years: [2006, 2007] },
      { teamAbbr: 'BOS', tier: 2, years: [2012] },
    ],
  },
  {
    playerKey: 'kareem-abdul-jabbar',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [1974, 1975] },
      { teamAbbr: 'LAL', tier: 1, years: [[1979, 1981]] },
      { teamAbbr: 'MIL', tier: 2, years: [1970, 1971] },
      { teamAbbr: 'LAL', tier: 2, years: [[1976, 1978], 1984] },
    ],
  },
  {
    playerKey: 'bobby-jones',
    stints: [
      { teamAbbr: 'DEN', tier: 1, league: 'ABA', years: [1975, 1976] },
      { teamAbbr: 'DEN', tier: 1, league: 'NBA', years: [1977, 1978] },
      { teamAbbr: 'PHI', tier: 1, league: 'NBA', years: [[1979, 1984]] },
      { teamAbbr: 'PHI', tier: 2, league: 'NBA', years: [1985] },
    ],
  },
  {
    playerKey: 'scottie-pippen',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [[1992, 1998]] },
      { teamAbbr: 'HOU', tier: 1, years: [1999] },
      { teamAbbr: 'CHI', tier: 2, years: [1991] },
      { teamAbbr: 'POR', tier: 2, years: [2000] },
    ],
  },
  {
    playerKey: 'michael-jordan',
    stints: [
      {
        teamAbbr: 'CHI',
        tier: 1,
        years: [
          [1988, 1993],
          [1996, 1998],
        ],
      },
    ],
  },
  {
    playerKey: 'gary-payton',
    stints: [{ teamAbbr: 'OKC', tier: 1, years: [[1994, 2002]] }],
  },
  {
    playerKey: 'chris-paul',
    stints: [
      { teamAbbr: 'NOP', tier: 1, years: [2009] },
      { teamAbbr: 'LAC', tier: 1, years: [[2012, 2017]] },
      { teamAbbr: 'NOP', tier: 2, years: [2008, 2011] },
    ],
  },
  {
    playerKey: 'dennis-johnson',
    stints: [
      { teamAbbr: 'OKC', tier: 1, years: [1979, 1980] },
      { teamAbbr: 'PHX', tier: 1, years: [[1981, 1983]] },
      { teamAbbr: 'BOS', tier: 1, years: [1987] },
      { teamAbbr: 'BOS', tier: 2, years: [[1984, 1986]] },
    ],
  },
  {
    playerKey: 'draymond-green',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [[2015, 2017], 2021, 2025] },
      { teamAbbr: 'GSW', tier: 2, years: [2018, 2019, 2022, 2023] },
    ],
  },
  {
    playerKey: 'hakeem-olajuwon',
    stints: [
      { teamAbbr: 'HOU', tier: 1, years: [1987, 1988, 1990, 1993, 1994] },
      { teamAbbr: 'HOU', tier: 2, years: [1985, 1991, 1996, 1997] },
    ],
  },
  {
    playerKey: 'jason-kidd',
    stints: [
      { teamAbbr: 'PHX', tier: 1, years: [1999, 2001] },
      { teamAbbr: 'BKN', tier: 1, years: [2002, 2006] },
      { teamAbbr: 'PHX', tier: 2, years: [2000] },
      { teamAbbr: 'BKN', tier: 2, years: [[2003, 2005], 2007] },
    ],
  },
  {
    playerKey: 'rudy-gobert',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [[2017, 2022]] },
      { teamAbbr: 'MIN', tier: 1, years: [2024] },
      { teamAbbr: 'MIN', tier: 2, years: [2025] },
    ],
  },
  {
    playerKey: 'dennis-rodman',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [[1989, 1993]] },
      { teamAbbr: 'SAS', tier: 1, years: [1995] },
      { teamAbbr: 'CHI', tier: 1, years: [1996] },
      { teamAbbr: 'SAS', tier: 2, years: [1994] },
    ],
  },
  {
    playerKey: 'john-havlicek',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1972, 1976]] },
      { teamAbbr: 'BOS', tier: 2, years: [[1969, 1971]] },
    ],
  },
  {
    playerKey: 'bruce-bowen',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [[2004, 2008]] },
      { teamAbbr: 'MIA', tier: 2, years: [2001] },
      { teamAbbr: 'SAS', tier: 2, years: [2002, 2003] },
    ],
  },
  {
    playerKey: 'michael-cooper',
    stints: [
      { teamAbbr: 'LAL', tier: 1, years: [1982, 1984, 1985, 1987, 1988] },
      { teamAbbr: 'LAL', tier: 2, years: [1981, 1983, 1986] },
    ],
  },
  {
    playerKey: 'david-robinson',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [1991, 1992, 1995, 1996] },
      { teamAbbr: 'SAS', tier: 2, years: [1990, 1993, 1994, 1998] },
    ],
  },
  {
    playerKey: 'norm-van-lier',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [1974, 1976, 1977] },
      { teamAbbr: 'SAC', tier: 2, years: [1971] },
      { teamAbbr: 'CHI', tier: 2, years: [1972, 1973, 1975, 1978] },
    ],
  },
  {
    playerKey: 'walt-frazier',
    stints: [{ teamAbbr: 'NYK', tier: 1, years: [[1969, 1975]] }],
  },
  {
    playerKey: 'kawhi-leonard',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [[2015, 2017]] },
      { teamAbbr: 'SAS', tier: 2, years: [2014] },
      { teamAbbr: 'TOR', tier: 2, years: [2019] },
      { teamAbbr: 'LAC', tier: 2, years: [2020, 2021] },
    ],
  },
  {
    playerKey: 'dave-debusschere',
    stints: [{ teamAbbr: 'NYK', tier: 1, years: [[1969, 1974]] }],
  },
  {
    playerKey: 'don-buse',
    stints: [
      { teamAbbr: 'IND', tier: 1, league: 'ABA', years: [1975, 1976] },
      { teamAbbr: 'IND', tier: 1, league: 'NBA', years: [1977] },
      { teamAbbr: 'PHX', tier: 1, league: 'NBA', years: [[1978, 1980]] },
    ],
  },
  {
    playerKey: 'lebron-james',
    stints: [
      { teamAbbr: 'CLE', tier: 1, years: [2009, 2010] },
      { teamAbbr: 'MIA', tier: 1, years: [[2011, 2013]] },
      { teamAbbr: 'MIA', tier: 2, years: [2014] },
    ],
  },
  {
    playerKey: 'ben-wallace',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [[2002, 2006]] },
      { teamAbbr: 'CHI', tier: 2, years: [2007] },
    ],
  },
  {
    playerKey: 'jerry-sloan',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [1969, 1972, 1974, 1975] },
      { teamAbbr: 'CHI', tier: 2, years: [1970, 1971] },
    ],
  },
  {
    playerKey: 'jrue-holiday',
    stints: [
      { teamAbbr: 'NOP', tier: 1, years: [2018] },
      { teamAbbr: 'MIL', tier: 1, years: [2021, 2023] },
      { teamAbbr: 'NOP', tier: 2, years: [2019] },
      { teamAbbr: 'MIL', tier: 2, years: [2022] },
      { teamAbbr: 'BOS', tier: 2, years: [2024] },
    ],
  },
  {
    playerKey: 'dikembe-mutombo',
    stints: [
      { teamAbbr: 'ATL', tier: 1, years: [1997, 1998] },
      { teamAbbr: 'PHI', tier: 1, years: [2001] },
      { teamAbbr: 'DEN', tier: 2, years: [1995] },
      { teamAbbr: 'ATL', tier: 2, years: [1999] },
      { teamAbbr: 'PHI', tier: 2, years: [2002] },
    ],
  },
  {
    playerKey: 'tony-allen',
    stints: [
      { teamAbbr: 'MEM', tier: 1, years: [2012, 2013, 2015] },
      { teamAbbr: 'MEM', tier: 2, years: [2011, 2016, 2017] },
    ],
  },
  {
    playerKey: 'kevin-mchale',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [[1986, 1988]] },
      { teamAbbr: 'BOS', tier: 2, years: [1983, 1989, 1990] },
    ],
  },
  {
    playerKey: 'alvin-robertson',
    stints: [
      { teamAbbr: 'SAS', tier: 1, years: [1987] },
      { teamAbbr: 'MIL', tier: 1, years: [1991] },
      { teamAbbr: 'SAS', tier: 2, years: [1986, 1988, 1989] },
      { teamAbbr: 'MIL', tier: 2, years: [1990] },
    ],
  },
  {
    playerKey: 'bam-adebayo',
    stints: [
      { teamAbbr: 'MIA', tier: 1, years: [2024] },
      { teamAbbr: 'MIA', tier: 2, years: [[2020, 2023], 2026] },
    ],
  },
  {
    playerKey: 'giannis-antetokounmpo',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [[2019, 2022]] },
      { teamAbbr: 'MIL', tier: 2, years: [2017] },
    ],
  },
  {
    playerKey: 'dwight-howard',
    stints: [
      { teamAbbr: 'ORL', tier: 1, years: [[2009, 2012]] },
      { teamAbbr: 'ORL', tier: 2, years: [2008] },
    ],
  },
  {
    playerKey: 'jerry-west',
    stints: [
      { teamAbbr: 'LAL', tier: 1, years: [[1970, 1973]] },
      { teamAbbr: 'LAL', tier: 2, years: [1969] },
    ],
  },
  {
    playerKey: 'joe-dumars',
    stints: [
      { teamAbbr: 'DET', tier: 1, years: [1989, 1990, 1992, 1993] },
      { teamAbbr: 'DET', tier: 2, years: [1991] },
    ],
  },
  {
    playerKey: 'sidney-moncrief',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [[1983, 1986]] },
      { teamAbbr: 'MIL', tier: 2, years: [1982] },
    ],
  },
  {
    playerKey: 'maurice-cheeks',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [[1983, 1986]] },
      { teamAbbr: 'PHI', tier: 2, years: [1987] },
    ],
  },
  {
    playerKey: 'artis-gilmore',
    stints: [
      { teamAbbr: null, tier: 1, league: 'ABA', years: [[1973, 1976]] },
      { teamAbbr: 'CHI', tier: 2, league: 'NBA', years: [1978] },
    ],
  },
  {
    playerKey: 'anthony-davis',
    stints: [
      { teamAbbr: 'NOP', tier: 1, years: [2018] },
      { teamAbbr: 'LAL', tier: 1, years: [2020, 2024] },
      { teamAbbr: 'NOP', tier: 2, years: [2015, 2017] },
    ],
  },
  {
    playerKey: 'mark-eaton',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [1985, 1986, 1989] },
      { teamAbbr: 'UTA', tier: 2, years: [1987, 1988] },
    ],
  },
  {
    playerKey: 'dan-roundfield',
    stints: [
      { teamAbbr: 'ATL', tier: 1, years: [1980, 1982, 1983] },
      { teamAbbr: 'ATL', tier: 2, years: [1981, 1984] },
    ],
  },
  {
    playerKey: 'nate-thurmond',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [1969, 1971] },
      { teamAbbr: 'GSW', tier: 2, years: [[1972, 1974]] },
    ],
  },
  {
    playerKey: 'paul-silas',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [1975, 1976] },
      { teamAbbr: 'PHX', tier: 2, years: [1971, 1972] },
      { teamAbbr: 'BOS', tier: 2, years: [1973] },
    ],
  },
  {
    playerKey: 'jimmy-butler',
    stints: [
      { teamAbbr: 'CHI', tier: 2, years: [[2014, 2016]] },
      { teamAbbr: 'MIN', tier: 2, years: [2018] },
      { teamAbbr: 'MIA', tier: 2, years: [2021] },
    ],
  },
  {
    playerKey: 'john-stockton',
    stints: [
      { teamAbbr: 'UTA', tier: 2, years: [1989, 1991, 1992, 1995, 1997] },
    ],
  },
  {
    playerKey: 'don-chaney',
    stints: [
      { teamAbbr: 'BOS', tier: 2, years: [[1972, 1975]] },
      { teamAbbr: 'LAL', tier: 2, years: [1977] },
    ],
  },
  {
    playerKey: 'karl-malone',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [[1997, 1999]] },
      { teamAbbr: 'UTA', tier: 2, years: [1988] },
    ],
  },
  {
    playerKey: 'paul-george',
    stints: [
      { teamAbbr: 'IND', tier: 1, years: [2014] },
      { teamAbbr: 'OKC', tier: 1, years: [2019] },
      { teamAbbr: 'IND', tier: 2, years: [2013, 2016] },
    ],
  },
  {
    playerKey: 'ron-artest',
    stints: [
      { teamAbbr: 'IND', tier: 1, years: [2004] },
      { teamAbbr: 'SAC', tier: 1, years: [2006] },
      { teamAbbr: 'IND', tier: 2, years: [2003] },
      { teamAbbr: 'HOU', tier: 2, years: [2009] },
    ],
  },
  {
    playerKey: 'rajon-rondo',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [2010, 2011] },
      { teamAbbr: 'BOS', tier: 2, years: [2009, 2012] },
    ],
  },
  {
    playerKey: 'marcus-camby',
    stints: [
      { teamAbbr: 'DEN', tier: 1, years: [2007, 2008] },
      { teamAbbr: 'DEN', tier: 2, years: [2005, 2006] },
    ],
  },
  {
    playerKey: 'buck-williams',
    stints: [
      { teamAbbr: 'POR', tier: 1, years: [1990, 1991] },
      { teamAbbr: 'BKN', tier: 2, years: [1988] },
      { teamAbbr: 'POR', tier: 2, years: [1992] },
    ],
  },
  {
    playerKey: 'doug-christie',
    stints: [
      { teamAbbr: 'SAC', tier: 1, years: [2003] },
      { teamAbbr: 'SAC', tier: 2, years: [2001, 2002, 2004] },
    ],
  },
  {
    playerKey: 'horace-grant',
    stints: [
      { teamAbbr: 'CHI', tier: 2, years: [1993, 1994] },
      { teamAbbr: 'ORL', tier: 2, years: [1995, 1996] },
    ],
  },
  {
    playerKey: 'tayshaun-prince',
    stints: [{ teamAbbr: 'DET', tier: 2, years: [[2005, 2008]] }],
  },
  {
    playerKey: 'marcus-smart',
    stints: [{ teamAbbr: 'BOS', tier: 1, years: [2019, 2020, 2022] }],
  },
  {
    playerKey: 'serge-ibaka',
    stints: [{ teamAbbr: 'OKC', tier: 1, years: [[2012, 2014]] }],
  },
  {
    playerKey: 'jaren-jackson-jr',
    stints: [
      { teamAbbr: 'MEM', tier: 1, years: [2022, 2023] },
      { teamAbbr: 'MEM', tier: 2, years: [2025] },
    ],
  },
  {
    playerKey: 'joakim-noah',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [2013, 2014] },
      { teamAbbr: 'CHI', tier: 2, years: [2011] },
    ],
  },
  {
    playerKey: 'paul-pressey',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [1985, 1986] },
      { teamAbbr: 'MIL', tier: 2, years: [1987] },
    ],
  },
  {
    playerKey: 'brian-taylor',
    stints: [
      { teamAbbr: 'BKN', tier: 1, league: 'ABA', years: [1975, 1976] },
      { teamAbbr: 'SAC', tier: 2, league: 'NBA', years: [1977] },
    ],
  },
  {
    playerKey: 'derrick-white',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [2026] },
      { teamAbbr: 'BOS', tier: 2, years: [2023, 2024] },
    ],
  },
  {
    playerKey: 'tyson-chandler',
    stints: [
      { teamAbbr: 'NYK', tier: 1, years: [2013] },
      { teamAbbr: 'DAL', tier: 2, years: [2011] },
      { teamAbbr: 'NYK', tier: 2, years: [2012] },
    ],
  },
  {
    playerKey: 'andrei-kirilenko',
    stints: [
      { teamAbbr: 'UTA', tier: 1, years: [2006] },
      { teamAbbr: 'UTA', tier: 2, years: [2004, 2005] },
    ],
  },
  {
    playerKey: 'dave-cowens',
    stints: [
      { teamAbbr: 'BOS', tier: 1, years: [1976] },
      { teamAbbr: 'BOS', tier: 2, years: [1975, 1980] },
    ],
  },
  {
    playerKey: 'joel-embiid',
    stints: [{ teamAbbr: 'PHI', tier: 2, years: [2018, 2019, 2021] }],
  },
  {
    playerKey: 'larry-bird',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [[1982, 1984]] }],
  },
  {
    playerKey: 'shaquille-oneal',
    stints: [{ teamAbbr: 'LAL', tier: 2, years: [2000, 2001, 2003] }],
  },
  {
    playerKey: 'dwyane-wade',
    stints: [{ teamAbbr: 'MIA', tier: 2, years: [2005, 2009, 2010] }],
  },
  {
    playerKey: 'patrick-ewing',
    stints: [{ teamAbbr: 'NYK', tier: 2, years: [1988, 1989, 1992] }],
  },
  {
    playerKey: 'victor-wembanyama',
    stints: [{ teamAbbr: 'SAS', tier: 1, years: [2024, 2026] }],
  },
  {
    playerKey: 'evan-mobley',
    stints: [{ teamAbbr: 'CLE', tier: 1, years: [2023, 2025] }],
  },
  {
    playerKey: 'ben-simmons',
    stints: [{ teamAbbr: 'PHI', tier: 1, years: [2020, 2021] }],
  },
  {
    playerKey: 'deandre-jordan',
    stints: [{ teamAbbr: 'LAC', tier: 1, years: [2015, 2016] }],
  },
  {
    playerKey: 'alonzo-mourning',
    stints: [{ teamAbbr: 'MIA', tier: 1, years: [1999, 2000] }],
  },
  {
    playerKey: 'wilt-chamberlain',
    stints: [{ teamAbbr: 'LAL', tier: 1, years: [1972, 1973] }],
  },
  {
    playerKey: 'bill-walton',
    stints: [{ teamAbbr: 'POR', tier: 1, years: [1977, 1978] }],
  },
  {
    playerKey: 'dyson-daniels',
    stints: [
      { teamAbbr: 'ATL', tier: 1, years: [2025] },
      { teamAbbr: 'ATL', tier: 2, years: [2026] },
    ],
  },
  {
    playerKey: 'alex-caruso',
    stints: [
      { teamAbbr: 'CHI', tier: 1, years: [2023] },
      { teamAbbr: 'CHI', tier: 2, years: [2024] },
    ],
  },
  {
    playerKey: 'brook-lopez',
    stints: [
      { teamAbbr: 'MIL', tier: 1, years: [2023] },
      { teamAbbr: 'MIL', tier: 2, years: [2020] },
    ],
  },
  {
    playerKey: 'moses-malone',
    stints: [
      { teamAbbr: 'PHI', tier: 1, years: [1983] },
      { teamAbbr: 'HOU', tier: 2, years: [1979] },
    ],
  },
  {
    playerKey: 'andre-iguodala',
    stints: [
      { teamAbbr: 'GSW', tier: 1, years: [2014] },
      { teamAbbr: 'PHI', tier: 2, years: [2011] },
    ],
  },
  {
    playerKey: 'og-anunoby',
    stints: [
      { teamAbbr: 'TOR', tier: 2, years: [2023] },
      { teamAbbr: 'NYK', tier: 2, years: [2026] },
    ],
  },
  {
    playerKey: 'matisse-thybulle',
    stints: [{ teamAbbr: 'PHI', tier: 2, years: [2021, 2022] }],
  },
  {
    playerKey: 'chauncey-billups',
    stints: [{ teamAbbr: 'DET', tier: 2, years: [2005, 2006] }],
  },
  {
    playerKey: 'shane-battier',
    stints: [{ teamAbbr: 'HOU', tier: 2, years: [2008, 2009] }],
  },
  {
    playerKey: 'clifford-robinson',
    stints: [
      { teamAbbr: 'PHX', tier: 2, years: [2000] },
      { teamAbbr: 'DET', tier: 2, years: [2002] },
    ],
  },
  {
    playerKey: 'elvin-hayes',
    stints: [{ teamAbbr: 'WAS', tier: 2, years: [1974, 1975] }],
  },
  {
    playerKey: 'chet-holmgren',
    stints: [{ teamAbbr: 'OKC', tier: 1, years: [2026] }],
  },
  {
    playerKey: 'ausar-thompson',
    stints: [{ teamAbbr: 'DET', tier: 1, years: [2026] }],
  },
  {
    playerKey: 'amen-thompson',
    stints: [{ teamAbbr: 'HOU', tier: 1, years: [2025] }],
  },
  {
    playerKey: 'luguentz-dort',
    stints: [{ teamAbbr: 'OKC', tier: 1, years: [2025] }],
  },
  {
    playerKey: 'herb-jones',
    stints: [{ teamAbbr: 'NOP', tier: 1, years: [2024] }],
  },
  {
    playerKey: 'mikal-bridges',
    stints: [{ teamAbbr: 'PHX', tier: 1, years: [2022] }],
  },
  {
    playerKey: 'scottie-barnes',
    stints: [{ teamAbbr: 'TOR', tier: 2, years: [2026] }],
  },
  {
    playerKey: 'cason-wallace',
    stints: [{ teamAbbr: 'OKC', tier: 2, years: [2026] }],
  },
  {
    playerKey: 'jalen-williams',
    stints: [{ teamAbbr: 'OKC', tier: 2, years: [2025] }],
  },
  {
    playerKey: 'toumani-camara',
    stints: [{ teamAbbr: 'POR', tier: 2, years: [2025] }],
  },
  {
    playerKey: 'jalen-suggs',
    stints: [{ teamAbbr: 'ORL', tier: 2, years: [2024] }],
  },
  {
    playerKey: 'dillon-brooks',
    stints: [{ teamAbbr: 'MEM', tier: 2, years: [2023] }],
  },
  {
    playerKey: 'robert-williams-iii',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [2022] }],
  },
  {
    playerKey: 'klay-thompson',
    stints: [{ teamAbbr: 'GSW', tier: 2, years: [2019] }],
  },
  {
    playerKey: 'al-horford',
    stints: [{ teamAbbr: 'BOS', tier: 2, years: [2018] }],
  },
  {
    playerKey: 'dejounte-murray',
    stints: [{ teamAbbr: 'SAS', tier: 2, years: [2018] }],
  },
  {
    playerKey: 'mike-conley',
    stints: [{ teamAbbr: 'MEM', tier: 2, years: [2013] }],
  },
  {
    playerKey: 'bill-russell',
    stints: [{ teamAbbr: 'BOS', tier: 1, years: [1969] }],
  },
  {
    playerKey: 'willis-reed',
    stints: [{ teamAbbr: 'NYK', tier: 1, years: [1970] }],
  },
  {
    playerKey: 'julius-erving',
    stints: [{ teamAbbr: 'BKN', tier: 1, league: 'ABA', years: [1976] }],
  },
  {
    playerKey: 'marc-gasol',
    stints: [{ teamAbbr: 'MEM', tier: 2, years: [2013] }],
  },
  {
    playerKey: 'danny-green',
    stints: [{ teamAbbr: 'SAS', tier: 2, years: [2017] }],
  },
];

const TIER_TO_AWARD: Record<AllDefTier, AwardType> = {
  1: 'ALL_DEF_1',
  2: 'ALL_DEF_2',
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

export const ALL_DEFENSIVE_AWARDS: HistoryAwardSeed[] =
  ALL_DEFENSIVE_CAREERS.flatMap((career) =>
    career.stints.flatMap((stint) => {
      const league = stint.league ?? 'NBA';
      const awardType = TIER_TO_AWARD[stint.tier];
      const notes = league === 'ABA' ? 'ABA All-Defensive' : null;

      return expandYears(stint.years).map((awardYear): HistoryAwardSeed => ({
        playerKey: career.playerKey,
        teamAbbr: stint.teamAbbr,
        awardType,
        awardYear,
        notes,
      }));
    }),
  );
