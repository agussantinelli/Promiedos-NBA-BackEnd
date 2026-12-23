import { describe, expect, it, mock } from 'bun:test';
import type {
  StandingRepository,
  StandingTeamRecord,
} from '../../repositories/standing-repository';
import { getStandings } from '../standing-service';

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
});
