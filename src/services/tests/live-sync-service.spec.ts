import { describe, expect, it, mock } from 'bun:test';
import { MemoryCacheStore } from '../../providers/cache-store';
import type { NbaDataProvider } from '../../providers/nba-provider';
import { LiveSyncService, type LiveSyncRepository } from '../live-sync-service';

describe('LiveSyncService', () => {
  it('syncs external games and NBA Cup winner and invalidates live cache', async () => {
    const upsertGame = mock(async () => {});
    const updateNbaCupWinner = mock(async () => {});
    const cache = new MemoryCacheStore(10, () => 1_000);
    cache.set('games:live', [{ id: 99 }], 10_000);

    const provider: NbaDataProvider = {
      name: 'mock',
      fetchScoreboardByDate: mock(async () => [
        {
          externalId: '0022600001',
          homeTeamAbbreviation: 'BOS',
          awayTeamAbbreviation: 'LAL',
          status: 'live' as const,
          period: 2,
          clock: '05:10',
          homeScore: 55,
          awayScore: 50,
          quarterScores: { home: [30, 25], away: [26, 24] },
          scheduledAt: new Date('2026-12-21T00:00:00Z'),
          broadcasters: [],
        },
        {
          externalId: '0022600002',
          homeTeamAbbreviation: 'UNK',
          awayTeamAbbreviation: 'LAL',
          status: 'scheduled' as const,
          period: null,
          clock: null,
          homeScore: null,
          awayScore: null,
          quarterScores: null,
          scheduledAt: new Date('2026-12-21T02:00:00Z'),
          broadcasters: [],
        },
      ]),
      fetchStandings: mock(async () => [
        {
          teamAbbreviation: 'MIL',
          conference: 'East' as const,
          wins: 18,
          losses: 9,
          homeWins: 10,
          homeLosses: 3,
          awayWins: 8,
          awayLosses: 6,
          isNbaCupWinner: true,
        },
      ]),
      fetchNews: mock(async () => []),
    };

    const repository: LiveSyncRepository = {
      findActiveSeasonId: mock(async () => 1),
      findTeamIdMap: mock(
        async () =>
          new Map([
            ['BOS', 2],
            ['LAL', 14],
          ]),
      ),
      upsertGame,
      updateNbaCupWinner,
    };

    const service = new LiveSyncService(provider, repository, cache);
    const result = await service.syncToday(new Date('2026-12-21T01:00:00Z'));

    expect(result).toEqual({
      date: '2026-12-20',
      syncedGames: 1,
      syncedStandings: 1,
      syncedBoxscores: 0,
    });
    expect(upsertGame).toHaveBeenCalledTimes(1);
    expect(updateNbaCupWinner).toHaveBeenCalledWith('MIL');
    expect(cache.get('games:live')).toBeNull();
  });

  it('automatically syncs boxscores for final games missing player stats', async () => {
    const upsertGameBoxscore = mock(async () => {});
    const fetchGameBoxscore = mock(async () => ({
      externalId: '0022600005',
      teams: [
        {
          teamAbbreviation: 'BOS',
          players: [],
        },
      ],
    }));

    const provider: NbaDataProvider = {
      name: 'mock',
      fetchScoreboardByDate: mock(async () => []),
      fetchStandings: mock(async () => []),
      fetchNews: mock(async () => []),
      fetchGameBoxscore,
    };

    const repository: LiveSyncRepository = {
      findActiveSeasonId: mock(async () => 1),
      findTeamIdMap: mock(async () => new Map()),
      upsertGame: mock(async () => {}),
      updateNbaCupWinner: mock(async () => {}),
      findFinalGamesMissingBoxscore: mock(async () => [
        { id: 42, externalId: '0022600005' },
      ]),
      upsertGameBoxscore,
    };

    const service = new LiveSyncService(
      provider,
      repository,
      new MemoryCacheStore(10, () => 1_000),
    );
    const result = await service.syncToday(new Date('2026-12-21T01:00:00Z'));

    expect(result.syncedBoxscores).toBe(1);
    expect(fetchGameBoxscore).toHaveBeenCalledWith('0022600005');
    expect(upsertGameBoxscore).toHaveBeenCalledTimes(1);
  });
});
