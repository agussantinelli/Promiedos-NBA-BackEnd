import { describe, expect, it, mock } from 'bun:test';
import type { GameRepository } from '../../repositories/game-repository';
import type { GameDto } from '../../types/game';
import { BadRequestError, NotFoundError } from '../../utils/errors';
import { getGameById, listGamesByDate, listTodayGames } from '../game-service';

const sampleGame: GameDto = {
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
};

describe('game-service', () => {
  it('requests games for the computed NBA UTC day range', async () => {
    const findByUtcRange = mock(async () => [sampleGame]);
    const repository: GameRepository = {
      findByUtcRange,
      findById: mock(async () => undefined),
    };

    const games = await listGamesByDate('2026-01-14', repository);

    expect(games).toEqual([sampleGame]);
    expect(findByUtcRange).toHaveBeenCalledWith(
      new Date('2026-01-14T05:00:00.000Z'),
      new Date('2026-01-15T05:00:00.000Z'),
    );
  });

  it('resolves NBA today date in America/New_York and queries its UTC range', async () => {
    const findByUtcRange = mock(async () => [sampleGame]);
    const repository: GameRepository = {
      findByUtcRange,
      findById: mock(async () => undefined),
    };

    const result = await listTodayGames(new Date('2026-01-15T03:00:00.000Z'), repository);

    expect(result.date).toBe('2026-01-14');
    expect(result.games).toEqual([sampleGame]);
    expect(findByUtcRange).toHaveBeenCalledWith(
      new Date('2026-01-14T05:00:00.000Z'),
      new Date('2026-01-15T05:00:00.000Z'),
    );
  });

  it('throws BadRequestError on invalid date without calling repository', async () => {
    const findByUtcRange = mock(async () => []);
    const repository: GameRepository = {
      findByUtcRange,
      findById: mock(async () => undefined),
    };

    await expect(listGamesByDate('2026-02-30', repository)).rejects.toThrow(BadRequestError);
    expect(findByUtcRange).not.toHaveBeenCalled();
  });

  it('returns game when id exists', async () => {
    const repository: GameRepository = {
      findByUtcRange: mock(async () => []),
      findById: mock(async () => sampleGame),
    };

    const game = await getGameById(1, repository);

    expect(game).toEqual(sampleGame);
  });

  it('throws NotFoundError when game id does not exist', async () => {
    const repository: GameRepository = {
      findByUtcRange: mock(async () => []),
      findById: mock(async () => undefined),
    };

    await expect(getGameById(999, repository)).rejects.toThrow(NotFoundError);
  });
});
