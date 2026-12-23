import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { createGameRepository } from '../game-repository';

function createGameDbMock(rows: unknown[], singleRow: unknown) {
  const whereCalls: Array<[string, string, unknown]> = [];
  const builder = {
    innerJoin: mock(() => builder),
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

const sampleJoinedRow = {
  id: 1,
  status: 'final' as const,
  period: 4,
  clock: '00:00',
  homeScore: 114,
  awayScore: 109,
  quarterScores: { home: [28, 30, 27, 29], away: [26, 28, 29, 26] },
  broadcasters: [],
  scheduledAt: new Date('2026-01-15T00:30:00.000Z'),
  homeTeamId: 2,
  homeTeamName: 'Celtics',
  homeTeamAbbreviation: 'BOS',
  homeTeamCity: 'Boston',
  homeTeamLogoUrl:
    'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
  homeTeamPrimaryColor: '#007A33',
  awayTeamId: 14,
  awayTeamName: 'Lakers',
  awayTeamAbbreviation: 'LAL',
  awayTeamCity: 'Los Angeles',
  awayTeamLogoUrl:
    'https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg',
  awayTeamPrimaryColor: '#552583',
};

describe('game-repository', () => {
  it('maps joined game rows into GameDto list for a UTC range', async () => {
    const start = new Date('2026-01-14T05:00:00.000Z');
    const end = new Date('2026-01-15T05:00:00.000Z');
    const { database, whereCalls } = createGameDbMock(
      [sampleJoinedRow],
      undefined,
    );
    const repository = createGameRepository(database);

    const games = await repository.findByUtcRange(start, end);

    expect(whereCalls).toEqual([
      ['g.scheduledAt', '>=', start],
      ['g.scheduledAt', '<', end],
    ]);
    expect(games).toEqual([
      {
        id: 1,
        status: 'final',
        period: 4,
        clock: '00:00',
        homeScore: 114,
        awayScore: 109,
        quarterScores: { home: [28, 30, 27, 29], away: [26, 28, 29, 26] },
        broadcasters: [],
        scheduledAt: '2026-01-15T00:30:00.000Z',
        homeTeam: {
          id: 2,
          name: 'Celtics',
          abbreviation: 'BOS',
          city: 'Boston',
          logoUrl:
            'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
          primaryColor: '#007A33',
        },
        awayTeam: {
          id: 14,
          name: 'Lakers',
          abbreviation: 'LAL',
          city: 'Los Angeles',
          logoUrl:
            'https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg',
          primaryColor: '#552583',
        },
      },
    ]);
  });

  it('returns empty array when no games match the UTC range', async () => {
    const { database } = createGameDbMock([], undefined);
    const repository = createGameRepository(database);

    const games = await repository.findByUtcRange(
      new Date('2026-07-15T04:00:00.000Z'),
      new Date('2026-07-16T04:00:00.000Z'),
    );

    expect(games).toEqual([]);
  });

  it('preserves nullable fields for scheduled games', async () => {
    const scheduledRow = {
      ...sampleJoinedRow,
      status: 'scheduled' as const,
      period: null,
      clock: null,
      homeScore: null,
      awayScore: null,
      quarterScores: null,
      homeTeamLogoUrl: null,
      homeTeamPrimaryColor: null,
    };
    const { database } = createGameDbMock([], scheduledRow);
    const repository = createGameRepository(database);

    const game = await repository.findById(1);

    expect(game?.status).toBe('scheduled');
    expect(game?.period).toBeNull();
    expect(game?.clock).toBeNull();
    expect(game?.homeScore).toBeNull();
    expect(game?.awayScore).toBeNull();
    expect(game?.quarterScores).toBeNull();
    expect(game?.homeTeam.logoUrl).toBeNull();
    expect(game?.homeTeam.primaryColor).toBeNull();
  });

  it('returns undefined when game id does not exist', async () => {
    const { database } = createGameDbMock([], undefined);
    const repository = createGameRepository(database);

    const game = await repository.findById(999);

    expect(game).toBeUndefined();
  });
});
