import { CACHE_TTL_MS, defaultCacheStore, type CacheStore } from '../integrations/cache-store';
import type { NbaDataProvider } from '../integrations/nba-provider';
import { teamRepository, type TeamRepository } from '../repositories/team-repository';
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
): Promise<TeamRecentGameDto[]> {
  await getTeamById(id, repository);
  return repository.findRecentGames(id, limit);
}

export async function getTeamRoster(
  id: number,
  repository: TeamRepository = teamRepository,
  options: TeamRosterOptions = {},
): Promise<TeamRosterDto> {
  let team = await getTeamById(id, repository);
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `roster:synced:team:${id}`;

  if (options.provider?.fetchTeamRoster && repository.syncRoster && !cache.get<boolean>(syncKey)) {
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
