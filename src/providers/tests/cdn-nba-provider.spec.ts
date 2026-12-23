import { describe, expect, it } from 'bun:test';
import { CdnNbaDataProvider } from '../cdn-nba-provider';

describe('CdnNbaDataProvider', () => {
  it('maps valid scoreboard payload for matching date', async () => {
    const provider = new CdnNbaDataProvider({
      scoreboardUrl: 'https://cdn.example.com/scoreboard.json',
      standingsUrl: null,
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              scoreboard: {
                gameDate: '2026-12-20',
                games: [
                  {
                    gameId: '0022600100',
                    gameStatus: 2,
                    period: 3,
                    gameClock: 'PT04M12.00S',
                    gameTimeUTC: '2026-12-21T00:00:00Z',
                    homeTeam: {
                      teamTricode: 'bos',
                      score: 88,
                      periods: [{ period: 1, score: 30 }],
                    },
                    awayTeam: {
                      teamTricode: 'lal',
                      score: 82,
                      periods: [{ period: 1, score: 25 }],
                    },
                    broadcasters: {
                      nationalTvBroadcasters: [{ broadcasterDisplay: 'ESPN' }],
                    },
                  },
                ],
              },
            }),
            { status: 200 },
          ),
      },
    });

    const games = await provider.fetchScoreboardByDate('2026-12-20');
    expect(games).toHaveLength(1);
    expect(games[0]?.externalId).toBe('0022600100');
    expect(games[0]?.homeTeamAbbreviation).toBe('BOS');
    expect(games[0]?.status).toBe('live');
    expect(games[0]?.broadcasters).toEqual([
      { name: 'ESPN', scope: 'national' },
    ]);
  });

  it('throws on malformed scoreboard payload', async () => {
    const provider = new CdnNbaDataProvider({
      scoreboardUrl: 'https://cdn.example.com/scoreboard.json',
      standingsUrl: null,
      httpOptions: {
        fetchFn: async () =>
          new Response(JSON.stringify({ invalid: true }), { status: 200 }),
      },
    });

    await expect(provider.fetchScoreboardByDate('2026-12-20')).rejects.toThrow(
      'Malformed scoreboard payload from external provider',
    );
  });

  it('maps standings payload including NBA Cup flag', async () => {
    const provider = new CdnNbaDataProvider({
      scoreboardUrl: null,
      standingsUrl: 'https://cdn.example.com/standings.json',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              standings: [
                {
                  teamTricode: 'mil',
                  conference: 'East',
                  wins: 20,
                  losses: 8,
                  homeWins: 12,
                  homeLosses: 2,
                  roadWins: 8,
                  roadLosses: 6,
                  isNbaCupWinner: true,
                },
              ],
            }),
            { status: 200 },
          ),
      },
    });

    const standings = await provider.fetchStandings();
    expect(standings).toEqual([
      {
        teamAbbreviation: 'MIL',
        conference: 'East',
        wins: 20,
        losses: 8,
        homeWins: 12,
        homeLosses: 2,
        awayWins: 8,
        awayLosses: 6,
        isNbaCupWinner: true,
      },
    ]);
  });
});
