import { describe, expect, it } from 'bun:test';
import type { PlayerRepository } from '../../repositories/player-repository';
import type { StatsRepository } from '../../repositories/stats-repository';
import { getPlayerStats } from '../player-stats-service';
import { NotFoundError } from '../../utils/errors';

const emptyStatsRepo: StatsRepository = {
  findGameBoxscoreMeta: async () => null,
  findGameBoxscore: async () => null,
  upsertGameBoxscore: async () => {},
  findPlayerStatRows: async () => [],
  findAllPlayerStatRows: async () => [],
};

const emptyPlayersRepo: PlayerRepository = {
  findPaginated: async () => ({ items: [], total: 0 }),
  findById: async () => undefined,
};

describe('player-stats-service', () => {
  it('throws NotFoundError when player does not exist', async () => {
    await expect(
      getPlayerStats(999, emptyStatsRepo, emptyPlayersRepo),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('computes season averages from DB game rows', async () => {
    const playersRepo: PlayerRepository = {
      findPaginated: async () => ({ items: [], total: 0 }),
      findById: async () => ({
        id: 7,
        firstName: 'Stephen',
        lastName: 'Curry',
        position: 'G',
        jerseyNumber: 30,
        height: '1.88 m',
        birthDate: '1988-03-14',
        photoUrl: null,
        birthPlace: null,
        nationality: null,
        weight: null,
        wingspan: null,
        draftYear: null,
        draftRound: null,
        draftPick: null,
        draftTeam: null,
        college: null,
        experienceYears: null,
        shoots: null,
        team: {
          id: 9,
          name: 'Warriors',
          abbreviation: 'GSW',
          city: 'Golden State',
          logoUrl: null,
        },
      }),
    };

    const statsRepo: StatsRepository = {
      ...emptyStatsRepo,
      findPlayerStatRows: async () => [
        {
          playerId: 7,
          firstName: 'Stephen',
          lastName: 'Curry',
          position: 'G',
          jerseyNumber: 30,
          photoUrl: null,
          teamId: 9,
          teamName: 'Warriors',
          teamAbbreviation: 'GSW',
          teamCity: 'Golden State',
          teamLogoUrl: null,
          teamPrimaryColor: '#1D428A',
          gameId: 100,
          scheduledAt: new Date('2026-12-01T00:00:00Z'),
          homeTeamId: 9,
          awayTeamId: 10,
          homeTeamName: 'Warriors',
          homeTeamAbbr: 'GSW',
          homeTeamCity: 'Golden State',
          homeTeamLogo: null,
          homeTeamColor: '#1D428A',
          awayTeamName: 'Lakers',
          awayTeamAbbr: 'LAL',
          awayTeamCity: 'Los Angeles',
          awayTeamLogo: null,
          awayTeamColor: '#552583',
          started: true,
          minutes: 34,
          points: 32,
          rebounds: 5,
          assists: 7,
          steals: 2,
          blocks: 0,
          turnovers: 2,
          fgMade: 11,
          fgAttempted: 20,
          fg3Made: 6,
          fg3Attempted: 12,
          ftMade: 4,
          ftAttempted: 4,
          plusMinus: 12,
        },
      ],
    };

    const result = await getPlayerStats(7, statsRepo, playersRepo);
    expect(result.gamesPlayed).toBe(1);
    expect(result.ppg).toBe(32);
    expect(result.stocks).toBe(2);
    expect(result.recentGames).toHaveLength(1);
  });
});
