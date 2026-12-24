import { describe, expect, it, mock } from 'bun:test';
import type {
  StandingRepository,
  StandingTeamRecord,
} from '../../repositories/standing-repository';
import {
  computePlayoffDefaultFlag,
  getPlayoffBracket,
  getStandings,
} from '../standing-service';

const teams: StandingTeamRecord[] = [
  {
    id: 1,
    name: 'Celtics',
    abbreviation: 'BOS',
    city: 'Boston',
    conference: 'East',
    division: 'Atlantic',
    logoUrl: null,
    isNbaCupWinner: true,
  },
  {
    id: 2,
    name: 'Knicks',
    abbreviation: 'NYK',
    city: 'New York',
    conference: 'East',
    division: 'Atlantic',
    logoUrl: null,
    isNbaCupWinner: false,
  },
  {
    id: 3,
    name: 'Lakers',
    abbreviation: 'LAL',
    city: 'Los Angeles',
    conference: 'West',
    division: 'Pacific',
    logoUrl: null,
    isNbaCupWinner: false,
  },
];

describe('standing-service', () => {
  it('computes conference standings with gamesBehind, home/away records, and NBA Cup flag', async () => {
    const repository: StandingRepository = {
      findTeams: mock(async () => teams),
      findFinalGames: mock(async () => [
        { homeTeamId: 1, awayTeamId: 2, homeScore: 110, awayScore: 100 },
        { homeTeamId: 2, awayTeamId: 3, homeScore: 95, awayScore: 105 },
      ]),
    };

    const result = await getStandings(repository);

    expect(result.east).toHaveLength(2);
    expect(result.east[0]).toMatchObject({
      rank: 1,
      teamId: 1,
      played: 1,
      wins: 1,
      losses: 0,
      winPct: 1,
      gamesBehind: 0,
      homeRecord: '1-0',
      awayRecord: '0-0',
      isNbaCupWinner: true,
    });
    expect(result.east[1]).toMatchObject({
      rank: 2,
      teamId: 2,
      played: 2,
      wins: 0,
      losses: 2,
      winPct: 0,
      gamesBehind: 1.5,
      homeRecord: '0-1',
      awayRecord: '0-1',
      isNbaCupWinner: false,
    });
    expect(result.west[0]).toMatchObject({
      rank: 1,
      teamId: 3,
      wins: 1,
      losses: 0,
      gamesBehind: 0,
      homeRecord: '0-0',
      awayRecord: '1-0',
      isNbaCupWinner: false,
    });
  });

  it('returns zeroed records when no final games exist', async () => {
    const repository: StandingRepository = {
      findTeams: mock(async () => teams),
      findFinalGames: mock(async () => []),
    };

    const result = await getStandings(repository);

    expect(result.east[0]).toMatchObject({
      played: 0,
      wins: 0,
      losses: 0,
      winPct: 0,
      gamesBehind: 0,
      homeRecord: '0-0',
      awayRecord: '0-0',
    });
  });

  it('builds projected Play-In and Playoff bracket and flips isPlayoffsDefault on April 11 or 82 games', async () => {
    const repository: StandingRepository = {
      findTeams: mock(async () => teams),
      findFinalGames: mock(async () => [
        { homeTeamId: 1, awayTeamId: 2, homeScore: 110, awayScore: 100 },
      ]),
    };

    const projected = await getPlayoffBracket(
      repository,
      undefined,
      undefined,
      new Date('2026-12-24T18:00:00Z'),
    );
    expect(projected.mode).toBe('PROJECTED');
    expect(projected.isPlayoffsDefault).toBe(false);
    expect(projected.east.firstRound).toHaveLength(4);
    expect(projected.east.playInMatchups).toHaveLength(3);
    expect(projected.finals.round).toBe('NBA_FINALS');

    const activeByDate = await getPlayoffBracket(
      repository,
      undefined,
      undefined,
      new Date('2027-04-11T18:00:00Z'),
    );
    expect(activeByDate.mode).toBe('ACTIVE');
    expect(activeByDate.isPlayoffsDefault).toBe(true);

    expect(
      computePlayoffDefaultFlag(
        {
          east: [
            {
              rank: 1,
              teamId: 1,
              name: 'Celtics',
              abbreviation: 'BOS',
              city: 'Boston',
              conference: 'East',
              division: 'Atlantic',
              logoUrl: null,
              played: 82,
              wins: 60,
              losses: 22,
              winPct: 0.732,
              gamesBehind: 0,
              homeRecord: '35-6',
              awayRecord: '25-16',
              lastTen: '8-2',
              streak: 'W3',
              isNbaCupWinner: false,
            },
          ],
          west: [],
        },
        '2027-04-05',
      ),
    ).toBe(true);
  });
});
