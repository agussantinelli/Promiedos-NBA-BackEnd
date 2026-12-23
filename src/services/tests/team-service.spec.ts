import { describe, expect, it, mock } from 'bun:test';
import { MemoryCacheStore } from '../../providers/cache-store';
import type { TeamRepository } from '../../repositories/team-repository';
import type {
  TeamDetailDto,
  TeamRecentGameDto,
  TeamRosterPlayerDto,
  TeamSummaryDto,
} from '../../types/team';
import { NotFoundError } from '../../utils/errors';
import {
  getTeamById,
  getTeamRecentGames,
  getTeamRoster,
  listTeams,
} from '../team-service';

const sampleSummary: TeamSummaryDto = {
  id: 2,
  name: 'Celtics',
  abbreviation: 'BOS',
  city: 'Boston',
  conference: 'East',
  division: 'Atlantic',
  logoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
  primaryColor: '#007A33',
  secondaryColor: '#BA9653',
  championships: 18,
};

const sampleDetail: TeamDetailDto = {
  ...sampleSummary,
  foundedYear: 1946,
  arena: 'TD Garden',
  arenaImageUrl: '/images/arenas/bos.webp',
  nickname: "The C's",
  headCoach: 'Joe Mazzulla',
  arenaCapacity: 19156,
  arenaOpenedYear: 1995,
  arenaAddress: '100 Legends Way, Boston, MA 02114',
  latitude: 42.3662,
  longitude: -71.0621,
  isNbaCupWinner: false,
};

const sampleRecentGame: TeamRecentGameDto = {
  gameId: 10,
  scheduledAt: '2026-12-19T00:00:00.000Z',
  isHome: true,
  opponent: {
    id: 14,
    name: 'Lakers',
    abbreviation: 'LAL',
    city: 'Los Angeles',
    logoUrl: null,
  },
  teamScore: 114,
  opponentScore: 109,
  result: 'W',
};

const samplePlayer: TeamRosterPlayerDto = {
  id: 2,
  firstName: 'Jayson',
  lastName: 'Tatum',
  position: 'F',
  jerseyNumber: 0,
  birthDate: '1998-03-03',
  height: '2.03 m',
  photoUrl: null,
};

function createRepositoryMock(
  overrides: Partial<TeamRepository> = {},
): TeamRepository {
  return {
    findMany: mock(async () => []),
    findById: mock(async () => undefined),
    findRecentGames: mock(async () => []),
    findRosterPlayers: mock(async () => []),
    ...overrides,
  };
}

describe('team-service', () => {
  it('lists teams with empty filters by default', async () => {
    const findMany = mock(async () => [sampleSummary]);
    const repository = createRepositoryMock({ findMany });

    const result = await listTeams(undefined, repository);

    expect(result).toEqual([sampleSummary]);
    expect(findMany).toHaveBeenCalledWith({});
  });

  it('lists teams forwarding conference and division filters to repository', async () => {
    const findMany = mock(async () => [sampleSummary]);
    const repository = createRepositoryMock({ findMany });

    const result = await listTeams(
      { conference: 'East', division: 'Atlantic' },
      repository,
    );

    expect(result).toEqual([sampleSummary]);
    expect(findMany).toHaveBeenCalledWith({
      conference: 'East',
      division: 'Atlantic',
    });
  });

  it('returns team detail when id exists', async () => {
    const repository = createRepositoryMock({
      findById: mock(async () => sampleDetail),
    });

    const result = await getTeamById(2, repository);

    expect(result).toEqual(sampleDetail);
  });

  it('throws NotFoundError when team id does not exist', async () => {
    const repository = createRepositoryMock();

    await expect(getTeamById(999, repository)).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it('returns recent games for an existing team and syncs once within TTL', async () => {
    const findRecentGames = mock(async () => [sampleRecentGame]);
    const syncRecentGames = mock(async () => 5);
    const cache = new MemoryCacheStore();
    const repository = createRepositoryMock({
      findById: mock(async () => sampleDetail),
      findRecentGames,
    });

    const first = await getTeamRecentGames(2, 5, repository, {
      syncRecentGames,
      cache,
    });
    const second = await getTeamRecentGames(2, 5, repository, {
      syncRecentGames,
      cache,
    });

    expect(first).toEqual([sampleRecentGame]);
    expect(second).toEqual([sampleRecentGame]);
    expect(syncRecentGames).toHaveBeenCalledTimes(1);
    expect(syncRecentGames).toHaveBeenCalledWith('BOS', 5);
    expect(findRecentGames).toHaveBeenCalledWith(2, 5);
  });

  it('returns roster with headCoach and players for an existing team', async () => {
    const repository = createRepositoryMock({
      findById: mock(async () => sampleDetail),
      findRosterPlayers: mock(async () => [samplePlayer]),
    });

    const result = await getTeamRoster(2, repository);

    expect(result).toEqual({
      headCoach: 'Joe Mazzulla',
      players: [samplePlayer],
    });
  });

  it('syncs roster from external provider once within TTL', async () => {
    const syncRoster = mock(async () => {});
    const fetchTeamRoster = mock(async () => ({
      headCoach: 'Joe Mazzulla',
      players: [
        {
          externalId: '4433188',
          firstName: 'Devin',
          lastName: 'Carter',
          position: 'G',
          jerseyNumber: 99,
          birthDate: '2002-03-18',
          height: '1.88 m',
          photoUrl: null,
        },
      ],
    }));
    const repository = createRepositoryMock({
      findById: mock(async () => sampleDetail),
      findRosterPlayers: mock(async () => [samplePlayer]),
      syncRoster,
    });
    const cache = new MemoryCacheStore(10, () => 1_000);

    await getTeamRoster(2, repository, {
      provider: { fetchTeamRoster },
      cache,
    });
    await getTeamRoster(2, repository, {
      provider: { fetchTeamRoster },
      cache,
    });

    expect(fetchTeamRoster).toHaveBeenCalledTimes(1);
    expect(syncRoster).toHaveBeenCalledTimes(1);
  });
});
