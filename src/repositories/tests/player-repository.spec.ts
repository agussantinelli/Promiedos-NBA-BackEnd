import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { createPlayerRepository } from '../player-repository';

function createPlayerDbMock(rows: unknown[], countRow: { total: string } | undefined, singleRow: unknown) {
  const limitCalls: number[] = [];
  const offsetCalls: number[] = [];

  const builder = {
    leftJoin: mock(() => builder),
    where: mock(() => builder),
    select: mock(() => builder),
    orderBy: mock(() => builder),
    limit: mock((value: number) => {
      limitCalls.push(value);
      return builder;
    }),
    offset: mock((value: number) => {
      offsetCalls.push(value);
      return builder;
    }),
    execute: mock(async () => rows),
    executeTakeFirst: mock(async () => (singleRow !== undefined ? singleRow : countRow)),
  };

  const database = {
    selectFrom: mock(() => builder),
  } as unknown as Kysely<Database>;

  return { database, limitCalls, offsetCalls };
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

describe('player-repository', () => {
  it('returns paginated players and total count with limit and offset', async () => {
    const { database, limitCalls, offsetCalls } = createPlayerDbMock(
      [samplePlayerRow],
      { total: '1' },
      undefined,
    );
    const repository = createPlayerRepository(database);

    const result = await repository.findPaginated({ page: 2, limit: 10, search: 'LeBron' });

    expect(limitCalls).toEqual([10]);
    expect(offsetCalls).toEqual([10]);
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
      total: 1,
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
    const repository = createPlayerRepository(database);

    const result = await repository.findById(1);

    expect(result?.team).toBeNull();
  });

  it('returns undefined when player id does not exist', async () => {
    const { database } = createPlayerDbMock([], undefined, undefined);
    const repository = createPlayerRepository(database);

    const result = await repository.findById(999);

    expect(result).toBeUndefined();
  });
});
