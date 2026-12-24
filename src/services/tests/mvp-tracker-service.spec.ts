import { describe, expect, it } from 'bun:test';
import type { StandingRepository } from '../../repositories/standing-repository';
import type { StatsRepository } from '../../repositories/stats-repository';
import { formatMvpTrackerCsv, getMvpTracker } from '../mvp-tracker-service';

const baseStatsRepo: StatsRepository = {
  findGameBoxscoreMeta: async () => null,
  findGameBoxscore: async () => null,
  upsertGameBoxscore: async () => {},
  findPlayerStatRows: async () => [],
  findAllPlayerStatRows: async () => [
    {
      playerId: 1,
      firstName: 'Shai',
      lastName: 'Gilgeous-Alexander',
      position: 'G',
      photoUrl: null,
      teamId: 1,
      teamName: 'Thunder',
      teamAbbreviation: 'OKC',
      teamCity: 'Oklahoma City',
      teamLogoUrl: null,
      teamPrimaryColor: '#007AC1',
      gamesPlayed: 68,
      totalMinutes: 2300,
      totalPoints: 2176,
      totalRebounds: 374,
      totalAssists: 435,
      totalSteals: 136,
      totalBlocks: 68,
      totalFgMade: 740,
      totalFgAttempted: 1400,
      totalFg3Made: 130,
      totalFg3Attempted: 340,
    },
  ],
};

const baseStandingsRepo: StandingRepository = {
  findTeams: async () => [
    {
      id: 1,
      name: 'Thunder',
      abbreviation: 'OKC',
      city: 'Oklahoma City',
      conference: 'West',
      division: 'Northwest',
      logoUrl: null,
      isNbaCupWinner: false,
    },
    {
      id: 2,
      name: 'Lakers',
      abbreviation: 'LAL',
      city: 'Los Angeles',
      conference: 'West',
      division: 'Pacific',
      logoUrl: null,
      isNbaCupWinner: false,
    },
  ],
  findFinalGames: async () => [
    { homeTeamId: 1, awayTeamId: 2, homeScore: 118, awayScore: 105 },
  ],
};

describe('mvp-tracker-service', () => {
  it('ranks eligible candidates and formats CSV output', async () => {
    const tracker = await getMvpTracker(10, baseStatsRepo, {
      standingsRepo: baseStandingsRepo,
      requiredGames: 65,
    });

    expect(tracker.candidates).toHaveLength(1);
    expect(tracker.candidates[0]?.isEligible).toBe(true);
    expect(tracker.candidates[0]?.teamWins).toBe(1);

    const csv = formatMvpTrackerCsv(tracker);
    expect(csv).toContain('Rank,Player,Team,GP,Eligible65');
    expect(csv).toContain('"Shai Gilgeous-Alexander",OKC,68,YES');
  });
});
