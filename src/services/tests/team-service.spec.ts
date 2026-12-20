import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { NotFoundError } from '../../utils/errors';
import { getTeamById, listTeams } from '../team-service';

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

describe('team-service', () => {
  it('lists teams with conference and division filters', async () => {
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

    const result = await listTeams({ conference: 'East', division: 'Atlantic' }, database);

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

    const result = await getTeamById(2, database);

    expect(result).toEqual(detail);
  });

  it('throws NotFoundError when team does not exist', async () => {
    const { database } = createTeamDbMock([], undefined);

    await expect(getTeamById(999, database)).rejects.toThrow(NotFoundError);
  });
});
