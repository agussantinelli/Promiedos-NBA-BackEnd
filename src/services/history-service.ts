import {
  historyRepository,
  type HistoryRepository,
} from '../repositories/history-repository';
import {
  playerRepository,
  type PlayerRepository,
} from '../repositories/player-repository';
import {
  teamRepository,
  type TeamRepository,
} from '../repositories/team-repository';
import type {
  AwardEntryDto,
  ChampionshipDto,
  DailyFactDto,
  HistoricalStoryDto,
  HistoryLeagueFilter,
  IconicSquadDto,
  IconicSquadsFilter,
  PalmaresEntryDto,
  PlayerHistoryDto,
  StoriesFilter,
  TeamHallOfFameDto,
  TeamHistoryDto,
  TeamLegendsResponseDto,
} from '../types/history';
import { NotFoundError } from '../utils/errors';
import { getNbaTodayDateString } from '../utils/nba-date';

function computeDayOfYear(date: Date): {
  month: number;
  day: number;
  dayOfYear: number;
} {
  const nbaDate = getNbaTodayDateString(date);
  const [year, month, day] = nbaDate.split('-').map(Number) as [
    number,
    number,
    number,
  ];
  const startOfYear = Date.UTC(year, 0, 0);
  const current = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((current - startOfYear) / 86_400_000);
  return { month, day, dayOfYear };
}

export async function getMvps(
  repo: HistoryRepository = historyRepository,
): Promise<AwardEntryDto[]> {
  return repo.findAwardsByTypes(['MVP', 'FMVP']);
}

export async function getAllStarSelections(
  repo: HistoryRepository = historyRepository,
): Promise<AwardEntryDto[]> {
  return repo.findAwardsByTypes(['ALL_STAR']);
}

export async function getAllNbaSelections(
  repo: HistoryRepository = historyRepository,
): Promise<AwardEntryDto[]> {
  return repo.findAwardsByTypes(['ALL_NBA_1', 'ALL_NBA_2', 'ALL_NBA_3']);
}

export async function getAllDefensiveSelections(
  repo: HistoryRepository = historyRepository,
): Promise<AwardEntryDto[]> {
  return repo.findAwardsByTypes(['ALL_DEF_1', 'ALL_DEF_2']);
}

export async function getHallOfFame(
  repo: HistoryRepository = historyRepository,
): Promise<AwardEntryDto[]> {
  return repo.findAwardsByTypes(['HOF']);
}

export async function getChampions(
  league: HistoryLeagueFilter = 'all',
  repo: HistoryRepository = historyRepository,
): Promise<ChampionshipDto[]> {
  return repo.findChampionships(league);
}

export async function getPalmares(
  league: HistoryLeagueFilter = 'all',
  repo: HistoryRepository = historyRepository,
  teamsRepo: TeamRepository = teamRepository,
): Promise<PalmaresEntryDto[]> {
  const [champions, teams] = await Promise.all([
    repo.findChampionships(league),
    teamsRepo.findMany({}),
  ]);

  const teamById = new Map(teams.map((team) => [team.id, team]));
  const grouped = new Map<number, PalmaresEntryDto>();

  for (const champ of champions) {
    if (champ.franchiseId === null) continue;
    const team = teamById.get(champ.franchiseId);
    if (!team) continue;

    const existing = grouped.get(team.id) ?? {
      franchiseId: team.id,
      name: team.name,
      abbreviation: team.abbreviation,
      city: team.city,
      logoUrl: team.logoUrl,
      totalTitles: 0,
      nbaTitles: 0,
      abaTitles: 0,
      years: [],
    };

    existing.totalTitles += 1;
    if (champ.league === 'NBA') {
      existing.nbaTitles += 1;
    } else {
      existing.abaTitles += 1;
    }
    existing.years.push({
      year: champ.year,
      league: champ.league,
      teamNameAtTime: champ.teamNameAtTime,
    });
    grouped.set(team.id, existing);
  }

  return Array.from(grouped.values()).sort(
    (a, b) =>
      b.totalTitles - a.totalTitles ||
      b.nbaTitles - a.nbaTitles ||
      a.name.localeCompare(b.name),
  );
}

export async function getTeamHallOfFame(
  teamId: number,
  repo: HistoryRepository = historyRepository,
  teamsRepo: TeamRepository = teamRepository,
): Promise<TeamHallOfFameDto[]> {
  const team = await teamsRepo.findById(teamId);
  if (!team) {
    throw new NotFoundError('Team not found');
  }
  return repo.findTeamHallOfFame(teamId);
}

export async function getTeamHistory(
  teamId: number,
  repo: HistoryRepository = historyRepository,
  teamsRepo: TeamRepository = teamRepository,
): Promise<TeamHistoryDto> {
  const team = await teamsRepo.findById(teamId);
  if (!team) {
    throw new NotFoundError('Team not found');
  }

  const [
    profile,
    championships,
    finalsAppearances,
    hallOfFame,
    relocations,
    historicalLogos,
    retiredJerseys,
    rivalries,
  ] = await Promise.all([
    repo.findTeamHistoryProfile(teamId),
    repo.findChampionshipsByFranchise(teamId, 'champion'),
    repo.findChampionshipsByFranchise(teamId, 'runner_up'),
    repo.findTeamHallOfFame(teamId),
    repo.findTeamRelocations(teamId),
    repo.findTeamHistoricalLogos(teamId),
    repo.findTeamRetiredJerseys(teamId),
    repo.findTeamRivalries(teamId),
  ]);

  return {
    profile,
    championships,
    finalsAppearances,
    hallOfFame,
    relocations,
    historicalLogos,
    retiredJerseys,
    rivalries,
  };
}

export async function getPlayerHistory(
  playerId: number,
  repo: HistoryRepository = historyRepository,
  playersRepo: PlayerRepository = playerRepository,
): Promise<PlayerHistoryDto> {
  const player = await playersRepo.findById(playerId);
  if (!player) {
    throw new NotFoundError(`Player with id ${playerId} not found`);
  }

  const [eraStatus, awards, records, retiredJerseys, championshipAppearances] =
    await Promise.all([
      repo.findPlayerEraStatus(playerId),
      repo.findAwardsByPlayerId(playerId),
      repo.findHistoricalRecordsByPlayerId(playerId),
      repo.findRetiredJerseysByPlayerId(playerId),
      repo.findPlayerChampionshipAppearances(playerId),
    ]);

  return {
    playerId,
    isActive: eraStatus?.isActive ?? true,
    era: eraStatus?.era ?? 'NBA',
    awards,
    records,
    retiredJerseys,
    championshipAppearances,
  };
}

export async function getFactOfTheDay(
  now: Date = new Date(),
  repo: HistoryRepository = historyRepository,
): Promise<DailyFactDto | null> {
  const { month, day, dayOfYear } = computeDayOfYear(now);
  return repo.findDailyFact(month, day, dayOfYear);
}

export async function getStories(
  filters?: StoriesFilter,
  repo: HistoryRepository = historyRepository,
): Promise<HistoricalStoryDto[]> {
  return repo.findStories(filters);
}

export async function getStoryBySlug(
  slug: string,
  repo: HistoryRepository = historyRepository,
): Promise<HistoricalStoryDto> {
  const story = await repo.findStoryBySlug(slug);
  if (!story) {
    throw new NotFoundError(`Story with slug ${slug} not found`);
  }
  return story;
}

export async function getIconicSquads(
  filters: IconicSquadsFilter = {},
  repo: HistoryRepository = historyRepository,
): Promise<IconicSquadDto[]> {
  return repo.findIconicSquads(filters);
}

export async function getTeamLegends(
  teamId: number,
  repo: HistoryRepository = historyRepository,
  teamRepo: TeamRepository = teamRepository,
): Promise<TeamLegendsResponseDto> {
  const team = await teamRepo.findById(teamId);
  if (!team) {
    throw new NotFoundError(`Team with id ${teamId} not found`);
  }
  const topThree = await repo.findFranchiseLegendsByTeamId(teamId);
  return {
    team: {
      id: team.id,
      name: team.name,
      abbreviation: team.abbreviation,
      city: team.city,
      logoUrl: team.logoUrl ?? null,
    },
    bestPlayer: topThree[0] ?? null,
    topThree,
  };
}
