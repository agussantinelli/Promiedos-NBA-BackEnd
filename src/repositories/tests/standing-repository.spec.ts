import { describe, expect, it, mock } from 'bun:test';
import type { Kysely } from 'kysely';
import type { Database } from '../../db/schema';
import { createStandingRepository } from '../standing-repository';

function createStandingDbMock(teams: unknown[], games: unknown[]) {
  let activeTable = '';
  const builder = {
    select: mock(() => builder),
    where: mock(() => builder),
    orderBy: mock(() => builder),
    execute: mock(async () => (activeTable === 'teams' ? teams : games)),
  };

  const database = {
    selectFrom: mock((table: string) => {
      activeTable = table;
      return builder;
    }),
  } as unknown as Kysely<Database>;

  return { database };
}

describe('standing-repository', () => {
  it('returns teams ordered from database', async () => {
    const sampleTeams = [
      {
        id: 2,
        name: 'Celtics',
        abbreviation: 'BOS',
        city: 'Boston',
        conference: 'East' as const,
        division: 'Atlantic',
        logoUrl: null,
        isNbaCupWinner: false,
      },
    ];
    const { database } = createStandingDbMock(sampleTeams, []);
    const repository = createStandingRepository(database);

    const result = await repository.findTeams();

    expect(result).toEqual(sampleTeams);
  });

  it('filters out final games with null scores', async () => {
    const sampleGames = [
      { homeTeamId: 2, awayTeamId: 14, homeScore: 114, awayScore: 109 },
      { homeTeamId: 2, awayTeamId: 14, homeScore: null, awayScore: 100 },
    ];
    const { database } = createStandingDbMock([], sampleGames);
    const repository = createStandingRepository(database);

    const result = await repository.findFinalGames();

    expect(result).toEqual([
      { homeTeamId: 2, awayTeamId: 14, homeScore: 114, awayScore: 109 },
    ]);
  });
});
