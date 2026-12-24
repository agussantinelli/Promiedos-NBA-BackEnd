import { describe, expect, it, mock } from 'bun:test';
import type { GameRepository } from '../../repositories/game-repository';
import type { GameDto } from '../../types/game';
import { BadRequestError, NotFoundError } from '../../utils/errors';
import {
  enrichGameWithPhase,
  getGameById,
  listGamesByDate,
  listLiveGames,
  listTodayGames,
} from '../game-service';
import { MemoryCacheStore } from '../../providers/cache-store';

const sampleGame: GameDto = {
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
  phase: 'REGULAR',
  roundLabel: null,
  isElimination: false,
};

describe('game-service', () => {
  it('requests games for the computed NBA UTC day range', async () => {
    const findByUtcRange = mock(async () => [sampleGame]);
    const repository: GameRepository = {
      findByUtcRange,
      findLiveGames: mock(async () => []),
      findById: mock(async () => undefined),
    };

    const games = await listGamesByDate('2026-01-14', repository);

    expect(games).toEqual([sampleGame]);
    expect(findByUtcRange).toHaveBeenCalledWith(
      new Date('2026-01-14T03:00:00.000Z'),
      new Date('2026-01-15T03:00:00.000Z'),
    );
  });

  it('resolves today date in America/Argentina/Buenos_Aires and queries its UTC range', async () => {
    const findByUtcRange = mock(async () => [sampleGame]);
    const repository: GameRepository = {
      findByUtcRange,
      findLiveGames: mock(async () => []),
      findById: mock(async () => undefined),
    };

    const result = await listTodayGames(
      new Date('2026-01-15T02:30:00.000Z'),
      repository,
    );

    expect(result.date).toBe('2026-01-14');
    expect(result.games).toEqual([sampleGame]);
    expect(findByUtcRange).toHaveBeenCalledWith(
      new Date('2026-01-14T03:00:00.000Z'),
      new Date('2026-01-15T03:00:00.000Z'),
    );
  });

  it('throws BadRequestError on invalid date without calling repository', async () => {
    const findByUtcRange = mock(async () => []);
    const repository: GameRepository = {
      findByUtcRange,
      findLiveGames: mock(async () => []),
      findById: mock(async () => undefined),
    };

    await expect(listGamesByDate('2026-02-30', repository)).rejects.toThrow(
      BadRequestError,
    );
    expect(findByUtcRange).not.toHaveBeenCalled();
  });

  it('includes yesterday live game in today tab and today 00:00 live game in yesterday tab until final', async () => {
    const now = new Date('2026-01-15T03:15:00.000Z');
    const yesterdayLiveGame: GameDto = {
      ...sampleGame,
      id: 10,
      status: 'live',
      scheduledAt: '2026-01-15T02:00:00.000Z',
    };
    const midnightLiveGame: GameDto = {
      ...sampleGame,
      id: 11,
      status: 'live',
      scheduledAt: '2026-01-15T03:00:00.000Z',
    };

    const repository: GameRepository = {
      findByUtcRange: mock(async (start) =>
        start.toISOString() === '2026-01-14T03:00:00.000Z'
          ? [yesterdayLiveGame]
          : [midnightLiveGame],
      ),
      findLiveGames: mock(async () => [yesterdayLiveGame, midnightLiveGame]),
      findById: mock(async () => undefined),
    };

    const todayResult = await listTodayGames(now, repository);
    expect(todayResult.date).toBe('2026-01-15');
    expect(todayResult.games.map((g) => g.id)).toEqual([10, 11]);

    const yesterdayResult = await listGamesByDate('2026-01-14', repository, {
      now,
    });
    expect(yesterdayResult.map((g) => g.id)).toEqual([10, 11]);

    const finishedMidnightGame: GameDto = {
      ...midnightLiveGame,
      status: 'final',
    };
    const finishedRepo: GameRepository = {
      findByUtcRange: mock(async (start) =>
        start.toISOString() === '2026-01-14T03:00:00.000Z'
          ? [yesterdayLiveGame]
          : [finishedMidnightGame],
      ),
      findLiveGames: mock(async () => [yesterdayLiveGame]),
      findById: mock(async () => undefined),
    };

    const yesterdayAfterFinish = await listGamesByDate(
      '2026-01-14',
      finishedRepo,
      { now },
    );
    expect(yesterdayAfterFinish.map((g) => g.id)).toEqual([10]);

    const todayAfterFinish = await listTodayGames(now, finishedRepo);
    expect(todayAfterFinish.games.map((g) => g.id)).toEqual([10, 11]);
  });

  it('returns game when id exists', async () => {
    const repository: GameRepository = {
      findByUtcRange: mock(async () => []),
      findLiveGames: mock(async () => []),
      findById: mock(async () => sampleGame),
    };

    const game = await getGameById(1, repository);

    expect(game).toEqual(sampleGame);
  });

  it('throws NotFoundError when game id does not exist', async () => {
    const repository: GameRepository = {
      findByUtcRange: mock(async () => []),
      findLiveGames: mock(async () => []),
      findById: mock(async () => undefined),
    };

    await expect(getGameById(999, repository)).rejects.toThrow(NotFoundError);
  });

  it('returns cached live games when present', async () => {
    const findLiveGames = mock(async () => [
      { ...sampleGame, status: 'live' as const },
    ]);
    const repository: GameRepository = {
      findByUtcRange: mock(async () => []),
      findLiveGames,
      findById: mock(async () => undefined),
    };
    const cache = new MemoryCacheStore(10, () => 1_000);

    const first = await listLiveGames(repository, cache);
    const second = await listLiveGames(repository, cache);

    expect(first).toHaveLength(1);
    expect(second).toHaveLength(1);
    expect(findLiveGames).toHaveBeenCalledTimes(1);
  });

  it('enriches games with REGULAR, PLAY_IN and PLAYOFF phase metadata', () => {
    const regular = enrichGameWithPhase({
      ...sampleGame,
      phase: undefined,
      scheduledAt: '2026-12-24T01:00:00.000Z',
    });
    expect(regular.phase).toBe('REGULAR');
    expect(regular.roundLabel).toBeNull();

    const playIn = enrichGameWithPhase({
      ...sampleGame,
      phase: undefined,
      scheduledAt: '2027-04-14T23:00:00.000Z',
    });
    expect(playIn.phase).toBe('PLAY_IN');
    expect(playIn.roundLabel).toBe('Play-In');

    const playoff = enrichGameWithPhase({
      ...sampleGame,
      phase: undefined,
      scheduledAt: '2027-05-20T23:00:00.000Z',
    });
    expect(playoff.phase).toBe('PLAYOFF');
    expect(playoff.roundLabel).toBe('Finales de Conf.');
  });
});
