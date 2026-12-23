import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { createPlayerRepository } from '../player-repository';

function createPlayerDbMock(
  rows: unknown[],
  countRow: { total: string } | undefined,
  singleRow: unknown,
) {
  const limitCalls: number[] = [];
  const offsetCalls: number[] = [];
  const whereCalls: unknown[] = [];
  const ilikePatterns: string[] = [];

  const eb = Object.assign(
    (col: string, op: string, val: unknown) => {
      if (op === 'ilike' && typeof val === 'string') {
        ilikePatterns.push(val);
      }
      return { col, op, val };
    },
    {
      or: (conditions: unknown[]) => conditions,
    },
  );

  const builder = {
    leftJoin: mock(() => builder),
    where: mock((colOrFn: unknown, op?: string, val?: unknown) => {
      if (typeof colOrFn === 'function') {
        whereCalls.push((colOrFn as (ebArg: typeof eb) => unknown)(eb));
      } else {
        whereCalls.push([colOrFn, op, val]);
      }
      return builder;
    }),
    select: mock(() => builder),
    groupBy: mock(() => builder),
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
    executeTakeFirst: mock(async () =>
      singleRow !== undefined ? singleRow : countRow,
    ),
  };

  const database = {
    selectFrom: mock(() => builder),
  } as unknown as Kysely<Database>;

  return { database, limitCalls, offsetCalls, whereCalls, ilikePatterns };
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
  teamLogoUrl: null,
};

describe('player-repository', () => {
  it('returns paginated players and trims search before building ilike pattern', async () => {
    const { database, limitCalls, offsetCalls, ilikePatterns } =
      createPlayerDbMock([samplePlayerRow], { total: '1' }, undefined);
    const repository = createPlayerRepository(database);

    const result = await repository.findPaginated({
      page: 2,
      limit: 10,
      search: '  LeBron  ',
    });

    expect(limitCalls).toEqual([10]);
    expect(offsetCalls).toEqual([10]);
    expect(ilikePatterns).toEqual(['%LeBron%', '%LeBron%']);
    expect(result).toEqual({
      items: [
        {
          id: 1,
          firstName: 'LeBron',
          lastName: 'James',
          position: 'F',
          jerseyNumber: 23,
          photoUrl:
            'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
          team: {
            id: 14,
            name: 'Lakers',
            abbreviation: 'LAL',
            city: 'Los Angeles',
            logoUrl: null,
          },
        },
      ],
      total: 1,
    });
  });

  it('applies teamId filter and ignores whitespace-only search', async () => {
    const { database, whereCalls, ilikePatterns } = createPlayerDbMock(
      [samplePlayerRow],
      { total: '1' },
      undefined,
    );
    const repository = createPlayerRepository(database);

    await repository.findPaginated({
      page: 1,
      limit: 25,
      teamId: 14,
      search: '   ',
    });

    expect(whereCalls).toEqual([['p.teamId', '=', 14]]);
    expect(ilikePatterns).toEqual([]);
  });

  it('defaults total to 0 when count query returns undefined', async () => {
    const { database } = createPlayerDbMock([], undefined, undefined);
    const repository = createPlayerRepository(database);

    const result = await repository.findPaginated({ page: 1, limit: 25 });

    expect(result).toEqual({ items: [], total: 0 });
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
