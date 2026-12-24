import { describe, expect, it, mock } from 'bun:test';
import type { PlayerRepository } from '../../repositories/player-repository';
import type { PlayerDto } from '../../types/player';
import { NotFoundError } from '../../utils/errors';
import {
  getPlayerAwards,
  getPlayerById,
  getPlayerTrajectory,
  listPlayers,
} from '../player-service';

const samplePlayer: PlayerDto = {
  id: 1,
  firstName: 'LeBron',
  lastName: 'James',
  position: 'F',
  jerseyNumber: 23,
  photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
  team: {
    id: 14,
    name: 'Lakers',
    abbreviation: 'LAL',
    city: 'Los Angeles',
    logoUrl: null,
  },
};

describe('player-service', () => {
  it('returns paginated players and computes totalPages for partial last page', async () => {
    const findPaginated = mock(async () => ({
      items: [samplePlayer],
      total: 26,
    }));
    const repository: PlayerRepository = {
      findPaginated,
      findById: mock(async () => undefined),
    };

    const result = await listPlayers(
      { page: 1, limit: 10, search: 'LeBron' },
      repository,
    );

    expect(findPaginated).toHaveBeenCalledWith({
      page: 1,
      limit: 10,
      search: 'LeBron',
    });
    expect(result).toEqual({
      items: [samplePlayer],
      pagination: {
        page: 1,
        limit: 10,
        total: 26,
        totalPages: 3,
      },
    });
  });

  it('computes exact totalPages when total is divisible by limit', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [samplePlayer], total: 50 })),
      findById: mock(async () => undefined),
    };

    const result = await listPlayers({ page: 2, limit: 25 }, repository);

    expect(result.pagination.totalPages).toBe(2);
  });

  it('returns zero totalPages when repository returns empty results', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async () => undefined),
    };

    const result = await listPlayers({ page: 1, limit: 25 }, repository);

    expect(result.pagination.totalPages).toBe(0);
  });

  it('returns player when id exists', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async () => samplePlayer),
    };

    const result = await getPlayerById(1, repository);

    expect(result).toEqual(samplePlayer);
  });

  it('throws NotFoundError when player does not exist', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async () => undefined),
    };

    await expect(getPlayerById(999, repository)).rejects.toThrow(NotFoundError);
  });

  it('groups player awards by awardType in getPlayerAwards', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async () => samplePlayer),
    };
    const historyRepo = {
      findAwardsByPlayerId: mock(async () => [
        {
          id: 1,
          playerId: 1,
          firstName: 'LeBron',
          lastName: 'James',
          photoUrl: null,
          awardType: 'MVP' as const,
          awardYear: 2024,
          inductionYear: null,
          league: 'NBA' as const,
          notes: null,
          team: null,
        },
        {
          id: 2,
          playerId: 1,
          firstName: 'LeBron',
          lastName: 'James',
          photoUrl: null,
          awardType: 'MVP' as const,
          awardYear: 2022,
          inductionYear: null,
          league: 'NBA' as const,
          notes: null,
          team: null,
        },
        {
          id: 3,
          playerId: 1,
          firstName: 'LeBron',
          lastName: 'James',
          photoUrl: null,
          awardType: 'ALL_STAR' as const,
          awardYear: 2025,
          inductionYear: null,
          league: 'NBA' as const,
          notes: null,
          team: null,
        },
      ]),
    };

    const result = await getPlayerAwards(1, repository, historyRepo);

    expect(result.totalAwards).toBe(3);
    expect(result.summary[0]).toEqual({
      awardType: 'MVP',
      count: 2,
      years: [2024, 2022],
    });
  });

  it('combines tenures, season stats and historical stints in getPlayerTrajectory', async () => {
    const repository: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async () => samplePlayer),
      findTenuresByPlayerId: mock(async () => [
        {
          teamId: 1,
          team: samplePlayer.team!,
          jerseyNumber: 23,
          joinedAt: '2020-01-01T00:00:00.000Z',
          leftAt: null,
          isCurrent: true,
        },
      ]),
      findSeasonStatsByPlayerId: mock(async () => []),
    };
    const historyRepo = {
      findAwardsByPlayerId: mock(async () => [
        {
          id: 1,
          playerId: 1,
          firstName: 'LeBron',
          lastName: 'James',
          photoUrl: null,
          awardType: 'RING_NBA' as const,
          awardYear: 2024,
          inductionYear: null,
          league: 'NBA' as const,
          notes: null,
          team: {
            id: 1,
            name: 'Celtics',
            abbreviation: 'BOS',
            city: 'Boston',
            logoUrl: null,
            primaryColor: null,
          },
        },
      ]),
      findRetiredJerseysByPlayerId: mock(async () => []),
      findPlayerChampionshipAppearances: mock(async () => []),
    };

    const result = await getPlayerTrajectory(1, repository, historyRepo);

    expect(result.tenures).toHaveLength(1);
    expect(result.historicalStints).toHaveLength(1);
    expect(result.historicalStints[0]?.championshipsCount).toBe(1);
  });
});
