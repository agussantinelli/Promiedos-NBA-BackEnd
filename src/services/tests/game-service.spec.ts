import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { BadRequestError, NotFoundError } from '../../utils/errors';
import { getGameById, listGamesByDate, listTodayGames } from '../game-service';

function createGameDbMock(rows: unknown[], singleRow: unknown) {
  const builder = {
    innerJoin: mock(() => builder),
    select: mock(() => builder),
    where: mock(() => builder),
    orderBy: mock(() => builder),
    execute: mock(async () => rows),
    executeTakeFirst: mock(async () => singleRow),
  };

  const database = {
    selectFrom: mock(() => builder),
  } as unknown as Kysely<Database>;

  return { database };
}

const sampleJoinedRow = {
  id: 1,
  status: 'final' as const,
  period: 4,
  clock: '00:00',
  homeScore: 114,
  awayScore: 109,
  quarterScores: { home: [28, 30, 27, 29], away: [26, 28, 29, 26] },
  scheduledAt: new Date('2026-01-15T00:30:00.000Z'),
  homeTeamId: 2,
  homeTeamName: 'Celtics',
  homeTeamAbbreviation: 'BOS',
  homeTeamCity: 'Boston',
  homeTeamLogoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
  homeTeamPrimaryColor: '#007A33',
  awayTeamId: 14,
  awayTeamName: 'Lakers',
  awayTeamAbbreviation: 'LAL',
  awayTeamCity: 'Los Angeles',
  awayTeamLogoUrl: 'https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg',
  awayTeamPrimaryColor: '#552583',
};

describe('game-service', () => {
  it('maps joined game rows into GameDto list for a date', async () => {
    const { database } = createGameDbMock([sampleJoinedRow], undefined);

    const games = await listGamesByDate('2026-01-14', database);

    expect(games).toHaveLength(1);
    expect(games[0]).toEqual({
      id: 1,
      status: 'final',
      period: 4,
      clock: '00:00',
      homeScore: 114,
      awayScore: 109,
      quarterScores: { home: [28, 30, 27, 29], away: [26, 28, 29, 26] },
      scheduledAt: '2026-01-15T00:30:00.000Z',
      homeTeam: {
        id: 2,
        name: 'Celtics',
        abbreviation: 'BOS',
        city: 'Boston',
        logoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
        primaryColor: '#007A33',
      },
      awayTeam: {
        id: 14,
        name: 'Lakers',
        abbreviation: 'LAL',
        city: 'Los Angeles',
        logoUrl: 'https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg',
        primaryColor: '#552583',
      },
    });
  });

  it('resolves NBA today date in America/New_York', async () => {
    const { database } = createGameDbMock([sampleJoinedRow], undefined);

    const result = await listTodayGames(new Date('2026-01-15T03:00:00.000Z'), database);

    expect(result.date).toBe('2026-01-14');
    expect(result.games).toHaveLength(1);
  });

  it('throws BadRequestError on invalid date', async () => {
    const { database } = createGameDbMock([], undefined);

    await expect(listGamesByDate('2026-02-30', database)).rejects.toThrow(BadRequestError);
  });

  it('throws NotFoundError when game id does not exist', async () => {
    const { database } = createGameDbMock([], undefined);

    await expect(getGameById(999, database)).rejects.toThrow(NotFoundError);
  });
});
