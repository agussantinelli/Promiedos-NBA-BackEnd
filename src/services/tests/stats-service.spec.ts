import { describe, expect, it, mock } from 'bun:test';
import { MemoryCacheStore } from '../../providers/cache-store';
import type { PlayerRepository } from '../../repositories/player-repository';
import type { StatsRepository } from '../../repositories/stats-repository';
import type { TeamRepository } from '../../repositories/team-repository';
import { NotFoundError } from '../../utils/errors';
import {
  formatMvpTrackerCsv,
  getGameBoxscore,
  getMvpTracker,
  getPlayerStats,
  getStatsLeaders,
  getTeamStatsSummary,
} from '../stats-service';

const sampleTeam = {
  id: 2,
  name: 'Celtics',
  abbreviation: 'BOS',
  city: 'Boston',
  logoUrl: null,
  primaryColor: null,
};

const sampleAwayTeam = {
  id: 1,
  name: 'Hawks',
  abbreviation: 'ATL',
  city: 'Atlanta',
  logoUrl: null,
  primaryColor: null,
};

function createStatsRepoMock(
  overrides: Partial<StatsRepository> = {},
): StatsRepository {
  return {
    findGameBoxscoreMeta: mock(async () => null),
    findGameBoxscore: mock(async () => null),
    upsertGameBoxscore: mock(async () => {}),
    findPlayerStatRows: mock(async () => []),
    findAllPlayerStatRows: mock(async () => []),
    ...overrides,
  };
}

describe('stats-service', () => {
  it('syncs game boxscore from provider when final game has no stored stats', async () => {
    const upsertGameBoxscore = mock(async () => {});
    const fetchGameBoxscore = mock(async () => ({
      teams: [{ teamAbbreviation: 'BOS', players: [] }],
    }));
    const boxscoreDto = {
      away: { team: sampleAwayTeam, players: [] },
      home: { team: sampleTeam, players: [] },
    };

    let calls = 0;
    const repository = createStatsRepoMock({
      findGameBoxscoreMeta: mock(async () => ({
        id: 10,
        externalId: '401910156',
        status: 'final' as const,
        homeTeam: sampleTeam,
        awayTeam: sampleAwayTeam,
      })),
      findGameBoxscore: mock(async () => {
        calls++;
        return calls === 1 ? null : boxscoreDto;
      }),
      upsertGameBoxscore,
    });

    const result = await getGameBoxscore(10, repository, {
      provider: { fetchGameBoxscore },
      cache: new MemoryCacheStore(),
      teamsRepo: { findRosterPlayers: async () => [] },
    });

    expect(fetchGameBoxscore).toHaveBeenCalledWith('401910156');
    expect(upsertGameBoxscore).toHaveBeenCalledTimes(1);
    expect(result).toEqual(boxscoreDto);
  });

  it('computes player season averages including Stocks and shooting percentages', async () => {
    const playersRepo = {
      findById: mock(async () => ({
        id: 7,
        firstName: 'Jayson',
        lastName: 'Tatum',
        position: 'F',
        jerseyNumber: 0,
        birthDate: null,
        height: null,
        photoUrl: null,
        team: { id: 2, name: 'Celtics', abbreviation: 'BOS', city: 'Boston' },
      })),
    } as unknown as PlayerRepository;

    const repository = createStatsRepoMock({
      findPlayerStatRows: mock(async () => [
        {
          playerId: 7,
          firstName: 'Jayson',
          lastName: 'Tatum',
          position: 'F',
          jerseyNumber: 0,
          photoUrl: null,
          teamId: 2,
          teamName: 'Celtics',
          teamAbbreviation: 'BOS',
          teamCity: 'Boston',
          teamLogoUrl: null,
          teamPrimaryColor: null,
          gameId: 10,
          scheduledAt: new Date('2026-12-20T00:00:00Z'),
          homeTeamId: 2,
          awayTeamId: 1,
          homeTeamName: 'Celtics',
          homeTeamAbbr: 'BOS',
          homeTeamCity: 'Boston',
          homeTeamLogo: null,
          homeTeamColor: null,
          awayTeamName: 'Hawks',
          awayTeamAbbr: 'ATL',
          awayTeamCity: 'Atlanta',
          awayTeamLogo: null,
          awayTeamColor: null,
          started: true,
          minutes: 36,
          points: 30,
          rebounds: 8,
          assists: 6,
          steals: 2,
          blocks: 1,
          turnovers: 2,
          fgMade: 10,
          fgAttempted: 20,
          fg3Made: 4,
          fg3Attempted: 10,
          ftMade: 6,
          ftAttempted: 6,
          plusMinus: 12,
        },
      ]),
    });

    const stats = await getPlayerStats(7, repository, playersRepo);
    expect(stats.gamesPlayed).toBe(1);
    expect(stats.ppg).toBe(30);
    expect(stats.stocks).toBe(3);
    expect(stats.fgPct).toBe(50);
    expect(stats.fg3Pct).toBe(40);
    expect(stats.ftPct).toBe(100);
    expect(stats.recentGames).toHaveLength(1);
  });

  it('ranks league leaders by Stocks descending', async () => {
    const repository = createStatsRepoMock({
      findAllPlayerStatRows: mock(async () => [
        {
          playerId: 1,
          firstName: 'Player',
          lastName: 'One',
          position: 'G',
          photoUrl: null,
          teamId: 2,
          teamName: 'Celtics',
          teamAbbreviation: 'BOS',
          teamCity: 'Boston',
          teamLogoUrl: null,
          teamPrimaryColor: null,
          gamesPlayed: 2,
          totalMinutes: 60,
          totalPoints: 40,
          totalRebounds: 10,
          totalAssists: 10,
          totalSteals: 2,
          totalBlocks: 0,
        },
        {
          playerId: 2,
          firstName: 'Player',
          lastName: 'Two',
          position: 'C',
          photoUrl: null,
          teamId: 2,
          teamName: 'Celtics',
          teamAbbreviation: 'BOS',
          teamCity: 'Boston',
          teamLogoUrl: null,
          teamPrimaryColor: null,
          gamesPlayed: 2,
          totalMinutes: 64,
          totalPoints: 36,
          totalRebounds: 22,
          totalAssists: 6,
          totalSteals: 4,
          totalBlocks: 6,
        },
      ]),
    });

    const leaders = await getStatsLeaders('stocks', 10, repository);
    expect(leaders[0]?.playerId).toBe(2);
    expect(leaders[0]?.value).toBe(5);
    expect(leaders[0]?.rank).toBe(1);
  });

  it('throws NotFoundError when team stats requested for unknown team', async () => {
    const teamsRepo = {
      findById: mock(async () => undefined),
    } as unknown as TeamRepository;

    await expect(
      getTeamStatsSummary(999, createStatsRepoMock(), teamsRepo),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('computes MVP tracker ranking with 65-game eligibility and CSV export', async () => {
    const repository = createStatsRepoMock({
      findAllPlayerStatRows: mock(async () => [
        {
          playerId: 1,
          firstName: 'Nikola',
          lastName: 'Jokic',
          position: 'C',
          photoUrl: null,
          teamId: 1,
          teamName: 'Nuggets',
          teamAbbreviation: 'DEN',
          teamCity: 'Denver',
          teamLogoUrl: null,
          teamPrimaryColor: null,
          gamesPlayed: 68,
          totalMinutes: 2380,
          totalPoints: 2040,
          totalRebounds: 884,
          totalAssists: 680,
          totalSteals: 102,
          totalBlocks: 68,
          totalFgMade: 800,
          totalFgAttempted: 1350,
          totalFg3Made: 120,
          totalFg3Attempted: 300,
        },
        {
          playerId: 2,
          firstName: 'Joel',
          lastName: 'Embiid',
          position: 'C',
          photoUrl: null,
          teamId: 2,
          teamName: '76ers',
          teamAbbreviation: 'PHI',
          teamCity: 'Philadelphia',
          teamLogoUrl: null,
          teamPrimaryColor: null,
          gamesPlayed: 40,
          totalMinutes: 1360,
          totalPoints: 1360,
          totalRebounds: 440,
          totalAssists: 200,
          totalSteals: 40,
          totalBlocks: 80,
          totalFgMade: 460,
          totalFgAttempted: 880,
          totalFg3Made: 60,
          totalFg3Attempted: 160,
        },
      ]),
    });

    const standingsRepo = {
      findTeams: mock(async () => [
        {
          id: 1,
          name: 'Nuggets',
          abbreviation: 'DEN',
          city: 'Denver',
          conference: 'West' as const,
          division: 'Northwest',
          logoUrl: null,
          isNbaCupWinner: false,
        },
        {
          id: 2,
          name: '76ers',
          abbreviation: 'PHI',
          city: 'Philadelphia',
          conference: 'East' as const,
          division: 'Atlantic',
          logoUrl: null,
          isNbaCupWinner: false,
        },
      ]),
      findFinalGames: mock(async () => []),
    };

    const tracker = await getMvpTracker(10, repository, {
      standingsRepo,
      requiredGames: 65,
    });

    expect(tracker.candidates).toHaveLength(2);
    expect(tracker.candidates[0]?.firstName).toBe('Nikola');
    expect(tracker.candidates[0]?.isEligible).toBe(true);
    expect(tracker.candidates[1]?.isEligible).toBe(false);
    expect(formatMvpTrackerCsv(tracker)).toContain('Nikola Jokic');
  });

  it('bypasses live boxscore cache when boxscore points diverge from live scoreboard', async () => {
    const cache = new MemoryCacheStore(10, () => 1_000);
    cache.set('boxscore:synced:game:7', true, 20_000);

    const makePlayer = (points: number) => ({
      playerId: 1,
      firstName: 'Test',
      lastName: 'Player',
      position: 'G',
      jerseyNumber: 1,
      photoUrl: null,
      started: true,
      minutes: 20,
      points,
      rebounds: 4,
      assists: 3,
      steals: 1,
      blocks: 0,
      stocks: 1,
      turnovers: 1,
      fgMade: 5,
      fgAttempted: 10,
      fg3Made: 2,
      fg3Attempted: 5,
      ftMade: 2,
      ftAttempted: 2,
      plusMinus: 0,
    });

    const staleBoxscore = {
      gameId: 7,
      home: { team: sampleTeam, players: [makePlayer(49)] },
      away: { team: sampleAwayTeam, players: [makePlayer(49)] },
    };

    const freshBoxscore = {
      gameId: 7,
      home: { team: sampleTeam, players: [makePlayer(51)] },
      away: { team: sampleAwayTeam, players: [makePlayer(49)] },
    };

    let synced = false;
    const fetchGameBoxscore = mock(async () => ({
      externalId: '401910007',
      teams: [{ teamAbbreviation: 'BOS', players: [] }],
    }));
    const repository = createStatsRepoMock({
      findGameBoxscoreMeta: mock(async () => ({
        id: 7,
        externalId: '401910007',
        status: 'live' as const,
        homeScore: 51,
        awayScore: 49,
        homeTeam: sampleTeam,
        awayTeam: sampleAwayTeam,
      })),
      findGameBoxscore: mock(async () =>
        synced ? freshBoxscore : staleBoxscore,
      ),
      upsertGameBoxscore: mock(async () => {
        synced = true;
      }),
    });

    const result = await getGameBoxscore(7, repository, {
      cache,
      provider: { fetchGameBoxscore },
    });

    expect(fetchGameBoxscore).toHaveBeenCalledTimes(1);
    expect(result?.home.players[0]?.points).toBe(51);
  });
});
