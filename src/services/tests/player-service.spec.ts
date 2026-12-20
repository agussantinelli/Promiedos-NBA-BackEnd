import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { NotFoundError } from '../../utils/errors';
import { getPlayerById, listPlayers } from '../player-service';

function createPlayerDbMock(rows: unknown[], countRow: { total: string } | undefined, singleRow: unknown) {
  const builder = {
    leftJoin: mock(() => builder),
    where: mock(() => builder),
    select: mock(() => builder),
    orderBy: mock(() => builder),
    limit: mock(() => builder),
    offset: mock(() => builder),
    execute: mock(async () => rows),
    executeTakeFirst: mock(async () => (singleRow !== undefined ? singleRow : countRow)),
  };

  const database = {
    selectFrom: mock(() => builder),
  } as unknown as Kysely<Database>;

  return { database };
}

const samplePlayerRow = {
  id: 1,
  firstName: 'LeBron',
  lastName: 'James',
  position: 'F',
  jerseyNumber: 23,
  photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
  teamId: 14,
  teamName: 'Lakers',
  teamAbbreviation: 'LAL',
  teamCity: 'Los Angeles',
};

describe('player-service', () => {
  it('returns paginated players with team summary', async () => {
    const { database } = createPlayerDbMock([samplePlayerRow], { total: '1' }, undefined);

    const result = await listPlayers({ page: 1, limit: 25, search: 'LeBron' }, database);

    expect(result).toEqual({
      items: [
        {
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
        },
      ],
      pagination: {
        page: 1,
        limit: 25,
        total: 1,
        totalPages: 1,
      },
    });
  });

  it('maps player without team to null team', async () => {
    const freeAgent = {
      ...samplePlayerRow,
      teamId: null,
      teamName: null,
      teamAbbreviation: null,
      teamCity: null,
    };
    const { database } = createPlayerDbMock([], undefined, freeAgent);

    const result = await getPlayerById(1, database);

    expect(result.team).toBeNull();
  });

  it('throws NotFoundError when player does not exist', async () => {
    const { database } = createPlayerDbMock([], undefined, undefined);

    await expect(getPlayerById(999, database)).rejects.toThrow(NotFoundError);
  });
});
