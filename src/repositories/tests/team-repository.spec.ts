import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { createTeamRepository } from '../team-repository';

function createTeamDbMock(rows: unknown[], singleRow: unknown) {
  const whereCalls: Array<[string, string, unknown]> = [];
  const builder = {
    select: mock(() => builder),
    where: mock((col: string, op: string, val: unknown) => {
      whereCalls.push([col, op, val]);
      return builder;
    }),
    orderBy: mock(() => builder),
    execute: mock(async () => rows),
    executeTakeFirst: mock(async () => singleRow),
  };

  const database = {
    selectFrom: mock(() => builder),
  } as unknown as Kysely<Database>;

  return { database, whereCalls };
}

describe('team-repository', () => {
  it('applies conference and division filters when listing teams', async () => {
    const sample = [
      {
        id: 2,
        name: 'Celtics',
        abbreviation: 'BOS',
        city: 'Boston',
        conference: 'East' as const,
        division: 'Atlantic',
        logoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
        primaryColor: '#007A33',
        secondaryColor: '#BA9653',
        championships: 18,
      },
    ];
    const { database, whereCalls } = createTeamDbMock(sample, undefined);
    const repository = createTeamRepository(database);

    const result = await repository.findMany({ conference: 'East', division: 'Atlantic' });

    expect(result).toEqual(sample);
    expect(whereCalls).toEqual([
      ['conference', '=', 'East'],
      ['division', '=', 'Atlantic'],
    ]);
  });

  it('returns team detail when id exists', async () => {
    const detail = {
      id: 2,
      name: 'Celtics',
      abbreviation: 'BOS',
      city: 'Boston',
      conference: 'East' as const,
      division: 'Atlantic',
      foundedYear: 1946,
      arena: 'TD Garden',
      arenaImageUrl: '/images/arenas/bos.webp',
      logoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
      primaryColor: '#007A33',
      secondaryColor: '#BA9653',
      championships: 18,
    };
    const { database } = createTeamDbMock([], detail);
    const repository = createTeamRepository(database);

    const result = await repository.findById(2);

    expect(result).toEqual(detail);
  });

  it('returns undefined when team id does not exist', async () => {
    const { database } = createTeamDbMock([], undefined);
    const repository = createTeamRepository(database);

    const result = await repository.findById(999);

    expect(result).toBeUndefined();
  });
});
