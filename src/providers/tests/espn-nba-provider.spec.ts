import { describe, expect, it } from 'bun:test';
import { EspnNbaDataProvider } from '../espn-nba-provider';

describe('EspnNbaDataProvider', () => {
  it('maps ESPN scoreboard events and normalizes team abbreviations', async () => {
    const provider = new EspnNbaDataProvider({
      scoreboardUrl:
        'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              events: [
                {
                  id: '401810248',
                  date: '2026-12-20T20:00Z',
                  competitions: [
                    {
                      status: {
                        period: 4,
                        displayClock: '0.0',
                        type: { state: 'post' },
                      },
                      competitors: [
                        {
                          homeAway: 'home',
                          team: { abbreviation: 'GS' },
                          score: '112',
                          linescores: [
                            { value: 28 },
                            { value: 30 },
                            { value: 27 },
                            { value: 27 },
                          ],
                        },
                        {
                          homeAway: 'away',
                          team: { abbreviation: 'WSH' },
                          score: '105',
                          linescores: [
                            { value: 25 },
                            { value: 26 },
                            { value: 24 },
                            { value: 30 },
                          ],
                        },
                      ],
                      broadcasts: [
                        { market: 'national', names: ['ESPN', 'Prime Video'] },
                        {
                          market: 'local',
                          names: ['KUNP 16', 'BlazerVision', 'NBA League Pass'],
                        },
                      ],
                    },
                  ],
                },
              ],
            }),
            { status: 200 },
          ),
      },
    });

    const games = await provider.fetchScoreboardByDate('2026-12-20');

    expect(games).toHaveLength(1);
    expect(games[0]).toMatchObject({
      externalId: '401810248',
      homeTeamAbbreviation: 'GSW',
      awayTeamAbbreviation: 'WAS',
      status: 'final',
      homeScore: 112,
      awayScore: 105,
      broadcasters: [
        { name: 'ESPN / Disney+', scope: 'national' },
        { name: 'Prime Video', scope: 'streaming' },
        { name: 'NBA League Pass', scope: 'streaming' },
      ],
    });
  });

  it('maps ESPN standings conferences and home/road split records', async () => {
    const provider = new EspnNbaDataProvider({
      scoreboardUrl: null,
      standingsUrl:
        'https://site.api.espn.com/apis/v2/sports/basketball/nba/standings',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              children: [
                {
                  name: 'Eastern Conference',
                  standings: {
                    entries: [
                      {
                        team: { abbreviation: 'NY' },
                        stats: [
                          { name: 'wins', value: 18 },
                          { name: 'losses', value: 10 },
                          { name: 'Home', displayValue: '11-3' },
                          { name: 'Road', displayValue: '7-7' },
                          { name: 'Last Ten Games', displayValue: '8-2' },
                          { name: 'streak', displayValue: 'W4' },
                        ],
                      },
                    ],
                  },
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
        teamAbbreviation: 'NYK',
        conference: 'East',
        wins: 18,
        losses: 10,
        homeWins: 11,
        homeLosses: 3,
        awayWins: 7,
        awayLosses: 7,
        lastTen: '8-2',
        streak: 'W4',
        isNbaCupWinner: false,
      },
    ]);
  });

  it('maps ESPN team roster with coach, height in meters, and player bio', async () => {
    const provider = new EspnNbaDataProvider({
      scoreboardUrl: null,
      rosterBaseUrl:
        'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              coach: [{ firstName: 'Joe', lastName: 'Mazzulla' }],
              athletes: [
                {
                  id: '4433188',
                  firstName: 'Devin',
                  lastName: 'Carter',
                  jersey: '99',
                  displayHeight: '6\' 2"',
                  displayWeight: '195 lbs',
                  dateOfBirth: '2002-03-18T08:00Z',
                  birthPlace: {
                    city: 'Miami',
                    state: 'FL',
                    country: 'USA',
                  },
                  college: { name: 'Providence' },
                  draft: {
                    year: 2024,
                    round: 1,
                    selection: 13,
                    team: { abbreviation: 'SAC' },
                  },
                  experience: { years: 2 },
                  position: { abbreviation: 'G' },
                  headshot: {
                    href: 'https://a.espncdn.com/headshots/4433188.png',
                  },
                },
              ],
            }),
            { status: 200 },
          ),
      },
    });

    const roster = await provider.fetchTeamRoster('BOS');
    expect(roster).toEqual({
      headCoach: 'Joe Mazzulla',
      players: [
        {
          externalId: '4433188',
          firstName: 'Devin',
          lastName: 'Carter',
          position: 'G',
          jerseyNumber: 99,
          birthDate: '2002-03-18',
          height: '1.88 m',
          photoUrl: 'https://a.espncdn.com/headshots/4433188.png',
          birthPlace: 'Miami, FL, USA',
          nationality: 'USA',
          weight: '88 kg',
          draftYear: 2024,
          draftRound: 1,
          draftPick: 13,
          draftTeam: 'SAC',
          college: 'Providence',
          experienceYears: 2,
        },
      ],
    });
  });

  it('maps ESPN team schedule completed games sorted by most recent', async () => {
    const provider = new EspnNbaDataProvider({
      scoreboardUrl: null,
      rosterBaseUrl:
        'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              events: [
                {
                  id: '401910100',
                  date: '2026-12-10T00:00Z',
                  competitions: [
                    {
                      status: {
                        period: 4,
                        type: { state: 'post', completed: true },
                      },
                      competitors: [
                        {
                          homeAway: 'home',
                          team: { abbreviation: 'BOS' },
                          score: { value: 112 },
                        },
                        {
                          homeAway: 'away',
                          team: { abbreviation: 'NY' },
                          score: { value: 104 },
                        },
                      ],
                    },
                  ],
                },
                {
                  id: '401910200',
                  date: '2026-12-22T00:00Z',
                  competitions: [
                    {
                      status: {
                        period: 0,
                        type: { state: 'pre', completed: false },
                      },
                      competitors: [
                        { homeAway: 'home', team: { abbreviation: 'BOS' } },
                        { homeAway: 'away', team: { abbreviation: 'GS' } },
                      ],
                    },
                  ],
                },
              ],
            }),
            { status: 200 },
          ),
      },
    });

    const games = await provider.fetchTeamRecentGames('BOS', 5);
    expect(games).toHaveLength(1);
    expect(games[0]).toMatchObject({
      externalId: '401910100',
      homeTeamAbbreviation: 'BOS',
      awayTeamAbbreviation: 'NYK',
      status: 'final',
      homeScore: 112,
      awayScore: 104,
    });
  });

  it('maps ESPN league leaders across categories and computes Stocks', async () => {
    const provider = new EspnNbaDataProvider({
      scoreboardUrl: null,
      leadersUrl:
        'https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/statistics/byathlete',
      httpOptions: {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              categories: [
                { name: 'general', names: ['gamesPlayed', 'avgRebounds'] },
                { name: 'offensive', names: ['avgPoints', 'avgAssists'] },
                { name: 'defensive', names: ['avgSteals', 'avgBlocks'] },
              ],
              athletes: [
                {
                  athlete: {
                    id: '3945274',
                    displayName: 'Luka Doncic',
                    teamShortName: 'LAL',
                    position: { abbreviation: 'G' },
                  },
                  categories: [
                    { name: 'general', values: [23, 8.9] },
                    { name: 'offensive', values: [36.39, 7.8] },
                    { name: 'defensive', values: [1.8, 0.5] },
                  ],
                },
              ],
            }),
            { status: 200 },
          ),
      },
    });

    const leaders = await provider.fetchLeagueLeaders();
    expect(leaders).toHaveLength(1);
    expect(leaders[0]).toMatchObject({
      externalId: '3945274',
      firstName: 'Luka',
      lastName: 'Doncic',
      teamAbbreviation: 'LAL',
      gamesPlayed: 23,
      ppg: 36.4,
      rpg: 8.9,
      apg: 7.8,
      spg: 1.8,
      bpg: 0.5,
      stocks: 2.3,
    });
  });
});
