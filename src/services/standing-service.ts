import type { Conference } from '../db/schema';
import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type { NbaDataProvider } from '../providers/nba-provider';
import {
  standingRepository,
  type StandingRepository,
  type StandingTeamRecord,
} from '../repositories/standing-repository';
import type {
  ConferencePlayoffBracketDto,
  PlayoffBracketDto,
  PlayoffMatchupDto,
  PlayoffSeedTeamDto,
  StandingsDto,
  TeamStandingDto,
} from '../types/standing';
import { getNbaTodayDateString } from '../utils/nba-date';

interface MutableStanding {
  team: StandingTeamRecord;
  played: number;
  wins: number;
  losses: number;
  homeWins: number;
  homeLosses: number;
  awayWins: number;
  awayLosses: number;
  lastTen: string;
  streak: string;
  pointDiff: number;
}

interface RankedCandidate {
  dto: TeamStandingDto;
  pointDiff: number;
}

function compareStandings(a: RankedCandidate, b: RankedCandidate): number {
  if (b.dto.winPct !== a.dto.winPct) {
    return b.dto.winPct - a.dto.winPct;
  }
  if (b.dto.wins !== a.dto.wins) {
    return b.dto.wins - a.dto.wins;
  }
  if (b.pointDiff !== a.pointDiff) {
    return b.pointDiff - a.pointDiff;
  }
  return a.dto.city.localeCompare(b.dto.city);
}

function toConferenceList(entries: MutableStanding[]): TeamStandingDto[] {
  const candidates: RankedCandidate[] = entries.map((entry) => {
    const winPct =
      entry.played === 0 ? 0 : Number((entry.wins / entry.played).toFixed(3));
    return {
      pointDiff: entry.pointDiff,
      dto: {
        rank: 0,
        teamId: entry.team.id,
        name: entry.team.name,
        abbreviation: entry.team.abbreviation,
        city: entry.team.city,
        conference: entry.team.conference,
        division: entry.team.division,
        logoUrl: entry.team.logoUrl,
        played: entry.played,
        wins: entry.wins,
        losses: entry.losses,
        winPct,
        gamesBehind: 0,
        homeRecord: `${entry.homeWins}-${entry.homeLosses}`,
        awayRecord: `${entry.awayWins}-${entry.awayLosses}`,
        lastTen: entry.lastTen,
        streak: entry.streak,
        isNbaCupWinner: entry.team.isNbaCupWinner,
      },
    };
  });

  candidates.sort(compareStandings);
  const leader = candidates[0]?.dto;

  return candidates.map((item, index) => {
    const gamesBehind = leader
      ? Math.max(
          0,
          (leader.wins - item.dto.wins + (item.dto.losses - leader.losses)) / 2,
        )
      : 0;
    return {
      ...item.dto,
      rank: index + 1,
      gamesBehind,
    };
  });
}

export async function getStandings(
  repository: StandingRepository = standingRepository,
  provider?: Pick<NbaDataProvider, 'fetchStandings'>,
  cache: CacheStore = defaultCacheStore,
): Promise<StandingsDto> {
  if (provider) {
    const cached = cache.get<StandingsDto>('standings:live');
    if (cached) {
      return cached;
    }
  }

  const [teams, externalStandings] = await Promise.all([
    repository.findTeams(),
    provider ? provider.fetchStandings().catch(() => []) : Promise.resolve([]),
  ]);

  const table = new Map<number, MutableStanding>();
  for (const team of teams) {
    table.set(team.id, {
      team,
      played: 0,
      wins: 0,
      losses: 0,
      homeWins: 0,
      homeLosses: 0,
      awayWins: 0,
      awayLosses: 0,
      lastTen: '0-0',
      streak: '—',
      pointDiff: 0,
    });
  }

  if (externalStandings.length > 0) {
    const byAbbr = new Map(
      Array.from(table.values()).map((entry) => [
        entry.team.abbreviation.toUpperCase(),
        entry,
      ]),
    );
    for (const ext of externalStandings) {
      const entry = byAbbr.get(ext.teamAbbreviation.toUpperCase());
      if (!entry) {
        continue;
      }
      entry.wins = ext.wins;
      entry.losses = ext.losses;
      entry.played = ext.wins + ext.losses;
      entry.homeWins = ext.homeWins;
      entry.homeLosses = ext.homeLosses;
      entry.awayWins = ext.awayWins;
      entry.awayLosses = ext.awayLosses;
      entry.lastTen = ext.lastTen ?? '0-0';
      entry.streak = ext.streak ?? '—';
    }

    const allEntries = Array.from(table.values());
    const dto: StandingsDto = {
      east: toConferenceList(
        allEntries.filter((entry) => entry.team.conference === 'East'),
      ),
      west: toConferenceList(
        allEntries.filter((entry) => entry.team.conference === 'West'),
      ),
    };
    cache.set('standings:live', dto, CACHE_TTL_MS.STANDINGS);
    return dto;
  }

  const games = await repository.findFinalGames();

  for (const game of games) {
    const home = table.get(game.homeTeamId);
    const away = table.get(game.awayTeamId);
    if (!home || !away) {
      continue;
    }

    home.played += 1;
    away.played += 1;
    home.pointDiff += game.homeScore - game.awayScore;
    away.pointDiff += game.awayScore - game.homeScore;

    if (game.homeScore > game.awayScore) {
      home.wins += 1;
      home.homeWins += 1;
      away.losses += 1;
      away.awayLosses += 1;
    } else if (game.awayScore > game.homeScore) {
      away.wins += 1;
      away.awayWins += 1;
      home.losses += 1;
      home.homeLosses += 1;
    }
  }

  const allEntries = Array.from(table.values());
  return {
    east: toConferenceList(
      allEntries.filter((entry) => entry.team.conference === 'East'),
    ),
    west: toConferenceList(
      allEntries.filter((entry) => entry.team.conference === 'West'),
    ),
  };
}

function toSeedTeam(
  item: TeamStandingDto | undefined,
): PlayoffSeedTeamDto | null {
  if (!item) return null;
  return {
    seed: item.rank,
    teamId: item.teamId,
    name: item.name,
    abbreviation: item.abbreviation,
    city: item.city,
    logoUrl: item.logoUrl,
    wins: item.wins,
    losses: item.losses,
    winPct: item.winPct,
    played: item.played,
  };
}

function buildConferenceBracket(
  conference: Conference,
  list: TeamStandingDto[],
): ConferencePlayoffBracketDto {
  const seed = (n: number) => toSeedTeam(list[n - 1]);
  const directSeeds = list
    .slice(0, 6)
    .map((entry) => toSeedTeam(entry))
    .filter((entry): entry is PlayoffSeedTeamDto => entry !== null);
  const playInSeeds = list
    .slice(6, 10)
    .map((entry) => toSeedTeam(entry))
    .filter((entry): entry is PlayoffSeedTeamDto => entry !== null);

  const s1 = seed(1);
  const s2 = seed(2);
  const s3 = seed(3);
  const s4 = seed(4);
  const s5 = seed(5);
  const s6 = seed(6);
  const s7 = seed(7);
  const s8 = seed(8);
  const s9 = seed(9);
  const s10 = seed(10);
  const confPrefix = conference.toLowerCase();

  const playInMatchups: PlayoffMatchupDto[] = [
    {
      id: `${confPrefix}-pi-7-8`,
      round: 'PLAY_IN',
      conference,
      label: 'Juego #7 (Ganador clasifica #7)',
      highSeed: s7,
      lowSeed: s8,
      highSeedLabel: s7 ? `#7 ${s7.abbreviation}` : '#7',
      lowSeedLabel: s8 ? `#8 ${s8.abbreviation}` : '#8',
    },
    {
      id: `${confPrefix}-pi-9-10`,
      round: 'PLAY_IN',
      conference,
      label: 'Eliminación #9 vs #10',
      highSeed: s9,
      lowSeed: s10,
      highSeedLabel: s9 ? `#9 ${s9.abbreviation}` : '#9',
      lowSeedLabel: s10 ? `#10 ${s10.abbreviation}` : '#10',
    },
    {
      id: `${confPrefix}-pi-8-final`,
      round: 'PLAY_IN',
      conference,
      label: 'Partido por el #8',
      highSeed: null,
      lowSeed: null,
      highSeedLabel: 'Perdedor #7 vs #8',
      lowSeedLabel: 'Ganador #9 vs #10',
    },
  ];

  const firstRound: PlayoffMatchupDto[] = [
    {
      id: `${confPrefix}-r1-1-8`,
      round: 'FIRST_ROUND',
      conference,
      label: 'Serie A · #1 vs #8',
      highSeed: s1,
      lowSeed: null,
      highSeedLabel: s1 ? `#1 ${s1.abbreviation}` : '#1',
      lowSeedLabel: 'Ganador Play-In 2',
    },
    {
      id: `${confPrefix}-r1-4-5`,
      round: 'FIRST_ROUND',
      conference,
      label: 'Serie B · #4 vs #5',
      highSeed: s4,
      lowSeed: s5,
      highSeedLabel: s4 ? `#4 ${s4.abbreviation}` : '#4',
      lowSeedLabel: s5 ? `#5 ${s5.abbreviation}` : '#5',
    },
    {
      id: `${confPrefix}-r1-3-6`,
      round: 'FIRST_ROUND',
      conference,
      label: 'Serie C · #3 vs #6',
      highSeed: s3,
      lowSeed: s6,
      highSeedLabel: s3 ? `#3 ${s3.abbreviation}` : '#3',
      lowSeedLabel: s6 ? `#6 ${s6.abbreviation}` : '#6',
    },
    {
      id: `${confPrefix}-r1-2-7`,
      round: 'FIRST_ROUND',
      conference,
      label: 'Serie D · #2 vs #7',
      highSeed: s2,
      lowSeed: null,
      highSeedLabel: s2 ? `#2 ${s2.abbreviation}` : '#2',
      lowSeedLabel: 'Ganador Play-In 1',
    },
  ];

  const conferenceSemis: PlayoffMatchupDto[] = [
    {
      id: `${confPrefix}-sf-1`,
      round: 'CONF_SEMIS',
      conference,
      label: 'Semifinal 1',
      highSeed: null,
      lowSeed: null,
      highSeedLabel: 'Ganador #1 / #8',
      lowSeedLabel: 'Ganador #4 / #5',
    },
    {
      id: `${confPrefix}-sf-2`,
      round: 'CONF_SEMIS',
      conference,
      label: 'Semifinal 2',
      highSeed: null,
      lowSeed: null,
      highSeedLabel: 'Ganador #3 / #6',
      lowSeedLabel: 'Ganador #2 / #7',
    },
  ];

  const conferenceFinals: PlayoffMatchupDto = {
    id: `${confPrefix}-cf`,
    round: 'CONF_FINALS',
    conference,
    label:
      conference === 'East'
        ? 'Final Conferencia Este'
        : 'Final Conferencia Oeste',
    highSeed: null,
    lowSeed: null,
    highSeedLabel: 'Ganador Semifinal 1',
    lowSeedLabel: 'Ganador Semifinal 2',
  };

  return {
    directSeeds,
    playInSeeds,
    playInMatchups,
    firstRound,
    conferenceSemis,
    conferenceFinals,
  };
}

export function computePlayoffDefaultFlag(
  standings: StandingsDto,
  nbaDateStr: string,
): boolean {
  const all = [...standings.east, ...standings.west];
  if (all.length > 0 && all.every((team) => team.played >= 82)) {
    return true;
  }
  const parts = nbaDateStr.split('-').map(Number);
  const month = parts[1] ?? 0;
  const day = parts[2] ?? 0;
  if ((month === 4 && day >= 11) || month === 5 || month === 6) {
    return true;
  }
  return false;
}

export async function getPlayoffBracket(
  repository: StandingRepository = standingRepository,
  provider?: Pick<NbaDataProvider, 'fetchStandings'>,
  cache: CacheStore = defaultCacheStore,
  now: Date = new Date(),
): Promise<PlayoffBracketDto> {
  const standings = await getStandings(repository, provider, cache);
  const all = [...standings.east, ...standings.west];
  const playedList = all.map((t) => t.played);
  const maxGamesPlayed = playedList.length > 0 ? Math.max(...playedList) : 0;
  const minGamesPlayed = playedList.length > 0 ? Math.min(...playedList) : 0;
  const nbaDateStr = getNbaTodayDateString(now);
  const isPlayoffsDefault = computePlayoffDefaultFlag(standings, nbaDateStr);

  return {
    mode: isPlayoffsDefault ? 'ACTIVE' : 'PROJECTED',
    isPlayoffsDefault,
    regularSeasonEndLabel: '11 de abril (82 partidos)',
    maxGamesPlayed,
    minGamesPlayed,
    east: buildConferenceBracket('East', standings.east),
    west: buildConferenceBracket('West', standings.west),
    finals: {
      id: 'nba-finals',
      round: 'NBA_FINALS',
      conference: 'NBA',
      label: 'Finales NBA',
      highSeed: null,
      lowSeed: null,
      highSeedLabel: 'Campeón Conferencia Este',
      lowSeedLabel: 'Campeón Conferencia Oeste',
    },
  };
}
