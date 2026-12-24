import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type { NbaDataProvider } from '../providers/nba-provider';
import {
  teamRepository,
  type TeamRepository,
} from '../repositories/team-repository';
import type {
  ListTeamsFilters,
  TeamDetailDto,
  TeamRecentGameDto,
  TeamRosterDto,
  TeamSummaryDto,
} from '../types/team';
import { NotFoundError } from '../utils/errors';

const DEFAULT_RECENT_GAMES_LIMIT = 10;

export interface TeamRosterOptions {
  provider?: Pick<NbaDataProvider, 'fetchTeamRoster'>;
  cache?: CacheStore;
}

export interface TeamRecentGamesOptions {
  syncRecentGames?: (
    teamAbbreviation: string,
    limit: number,
  ) => Promise<number>;
  syncMissingGameBoxscore?: (gameId: number) => Promise<void>;
  cache?: CacheStore;
}

export async function listTeams(
  filters: ListTeamsFilters = {},
  repository: TeamRepository = teamRepository,
): Promise<TeamSummaryDto[]> {
  return repository.findMany(filters);
}

export async function getTeamById(
  id: number,
  repository: TeamRepository = teamRepository,
): Promise<TeamDetailDto> {
  const team = await repository.findById(id);

  if (!team) {
    throw new NotFoundError(`Team with id ${id} not found`);
  }

  return team;
}

export async function getTeamRecentGames(
  id: number,
  limit = DEFAULT_RECENT_GAMES_LIMIT,
  repository: TeamRepository = teamRepository,
  options: TeamRecentGamesOptions = {},
): Promise<TeamRecentGameDto[]> {
  const team = await getTeamById(id, repository);
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `recent-games:synced:team:${id}`;

  if (options.syncRecentGames && !cache.get<boolean>(syncKey)) {
    const synced = await options
      .syncRecentGames(team.abbreviation, limit)
      .catch(() => 0);
    if (synced > 0) {
      cache.set(syncKey, true, CACHE_TTL_MS.STANDINGS);
    }
  }

  const games = await repository.findRecentGames(id, limit);

  if (options.syncMissingGameBoxscore) {
    const missing = games.filter((game) => !game.topScorer).slice(0, 15);
    if (missing.length > 0) {
      await Promise.allSettled(
        missing.map((game) => options.syncMissingGameBoxscore!(game.gameId)),
      );
      return repository.findRecentGames(id, limit);
    }
  }

  return games;
}

export async function getTeamRoster(
  id: number,
  repository: TeamRepository = teamRepository,
  options: TeamRosterOptions = {},
): Promise<TeamRosterDto> {
  let team = await getTeamById(id, repository);
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `roster:synced:team:${id}`;

  if (
    options.provider?.fetchTeamRoster &&
    repository.syncRoster &&
    !cache.get<boolean>(syncKey)
  ) {
    const externalRoster = await options.provider
      .fetchTeamRoster(team.abbreviation)
      .catch(() => null);
    if (externalRoster && externalRoster.players.length > 0) {
      await repository.syncRoster(id, externalRoster);
      cache.set(syncKey, true, CACHE_TTL_MS.TEAMS);
      team = await getTeamById(id, repository);
    }
  }

  const players = await repository.findRosterPlayers(id);

  return {
    headCoach: team.headCoach,
    players,
  };
}
