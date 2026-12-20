import { describe, expect, it, mock } from 'bun:test';
import type { PlayerRepository } from '../../repositories/player-repository';
import type { PlayerDto } from '../../types/player';
import { NotFoundError } from '../../utils/errors';
import { getPlayerById, listPlayers } from '../player-service';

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
  },
};

describe('player-service', () => {
  it('returns paginated players and computes totalPages', async () => {
    const findPaginated = mock(async () => ({ items: [samplePlayer], total: 26 }));
    const repository: PlayerRepository = {
      findPaginated,
      findById: mock(async () => undefined),
    };

    const result = await listPlayers({ page: 1, limit: 25, search: 'LeBron' }, repository);

    expect(findPaginated).toHaveBeenCalledWith({ page: 1, limit: 25, search: 'LeBron' });
    expect(result).toEqual({
      items: [samplePlayer],
      pagination: {
        page: 1,
        limit: 25,
        total: 26,
        totalPages: 2,
      },
    });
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
});
