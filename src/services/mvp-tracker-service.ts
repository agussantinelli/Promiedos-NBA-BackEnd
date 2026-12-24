import { type CacheStore } from '../providers/cache-store';
import type { NbaDataProvider } from '../providers/nba-provider';
import { standingRepository, type StandingRepository } from '../repositories/standing-repository';
import { statsRepository, type StatsRepository } from '../repositories/stats-repository';
import { type TeamRepository } from '../repositories/team-repository';
import type {
  MvpTrackerCandidateDto,
  MvpTrackerDto,
  StatsLeaderDto,
} from '../types/stats';
import {
  computePercentage,
  computePerGameAverage,
  roundStat,
} from '../utils/stats-math';
import { getStandings } from './standing-service';
import { getStatsLeaders } from './stats-service';

export interface MvpTrackerOptions {
  provider?: Pick<NbaDataProvider, 'fetchLeagueLeaders' | 'fetchStandings'>;
  cache?: CacheStore;
  teamsRepo?: Pick<TeamRepository, 'findMany'>;
  standingsRepo?: StandingRepository;
  requiredGames?: number;
}

function computeMvpCompositeScore(
  candidate: StatsLeaderDto,
  teamWinPct: number,
  conferenceRank: number | null,
  maxTeamGames: number,
): number {
  const rankBonus =
    conferenceRank === 1
      ? 5
      : conferenceRank !== null && conferenceRank <= 3
        ? 3
        : conferenceRank !== null && conferenceRank <= 6
          ? 1.5
          : 0;
  const fgBonus = candidate.fgPct > 0 ? (candidate.fgPct - 44) * 0.25 : 0;
  const fg3Bonus = candidate.fg3Pct > 35 ? (candidate.fg3Pct - 35) * 0.45 : 0;

  const baseScore =
    candidate.ppg * 1.12 +
    candidate.apg * 1.0 +
    candidate.rpg * 0.65 +
    candidate.stocks * 1.45 +
    fgBonus +
    fg3Bonus +
    teamWinPct * 24 +
    rankBonus;

  const paceTarget = Math.max(1, maxTeamGames * 0.79);
  const paceRatio = Math.min(1, candidate.gamesPlayed / paceTarget);
  return baseScore * (0.85 + 0.15 * paceRatio);
}

export async function getMvpTracker(
  limit = 10,
  repository: StatsRepository = statsRepository,
  options: MvpTrackerOptions = {},
): Promise<MvpTrackerDto> {
  const requiredGames = options.requiredGames ?? 65;
  const [externalLeaders, dbRows, standings] = await Promise.all([
    getStatsLeaders('ppg', 80, repository, {
      provider: options.provider,
      cache: options.cache,
      teamsRepo: options.teamsRepo,
    }),
    repository.findAllPlayerStatRows().catch(() => []),
    getStandings(
      options.standingsRepo ?? standingRepository,
      options.provider,
      options.cache,
    ),
  ]);

  const standingByTeamId = new Map<
    number,
    {
      wins: number;
      losses: number;
      winPct: number;
      rank: number;
      played: number;
    }
  >();

  let maxTeamGames = 0;
  for (const list of [standings.east, standings.west]) {
    list.forEach((entry) => {
      maxTeamGames = Math.max(maxTeamGames, entry.played);
      standingByTeamId.set(entry.teamId, {
        wins: entry.wins,
        losses: entry.losses,
        winPct: entry.winPct,
        rank: entry.rank,
        played: entry.played,
      });
    });
  }

  const mergedByKey = new Map<string, StatsLeaderDto>();
  for (const leader of externalLeaders) {
    const key =
      leader.playerId > 0
        ? `id:${leader.playerId}`
        : `name:${leader.firstName.toLowerCase()} ${leader.lastName.toLowerCase()}`;
    mergedByKey.set(key, leader);
  }

  for (const row of dbRows) {
    if (row.gamesPlayed <= 0) continue;
    const idKey = `id:${row.playerId}`;
    const nameKey = `name:${row.firstName.toLowerCase()} ${row.lastName.toLowerCase()}`;
    if (mergedByKey.has(idKey) || mergedByKey.has(nameKey)) continue;

    const spg = computePerGameAverage(row.totalSteals, row.gamesPlayed);
    const bpg = computePerGameAverage(row.totalBlocks, row.gamesPlayed);
    mergedByKey.set(idKey, {
      rank: 0,
      playerId: row.playerId,
      firstName: row.firstName,
      lastName: row.lastName,
      position: row.position,
      photoUrl: row.photoUrl,
      team:
        row.teamId && row.teamName && row.teamAbbreviation && row.teamCity
          ? {
              id: row.teamId,
              name: row.teamName,
              abbreviation: row.teamAbbreviation,
              city: row.teamCity,
              logoUrl: row.teamLogoUrl,
              primaryColor: row.teamPrimaryColor,
            }
          : null,
      gamesPlayed: row.gamesPlayed,
      value: computePerGameAverage(row.totalPoints, row.gamesPlayed),
      ppg: computePerGameAverage(row.totalPoints, row.gamesPlayed),
      rpg: computePerGameAverage(row.totalRebounds, row.gamesPlayed),
      apg: computePerGameAverage(row.totalAssists, row.gamesPlayed),
      spg,
      bpg,
      stocks: roundStat(spg + bpg, 1),
      fgPct: computePercentage(row.totalFgMade ?? 0, row.totalFgAttempted ?? 0),
      fg3Pct: computePercentage(
        row.totalFg3Made ?? 0,
        row.totalFg3Attempted ?? 0,
      ),
    });
  }

  const minSampleGames =
    maxTeamGames >= 15 ? Math.max(8, Math.floor(maxTeamGames * 0.35)) : 1;

  const scored = Array.from(mergedByKey.values())
    .filter((leader) => leader.gamesPlayed >= minSampleGames)
    .map((leader) => {
      const teamStanding = leader.team
        ? standingByTeamId.get(leader.team.id)
        : undefined;
      const teamWins = teamStanding?.wins ?? 0;
      const teamLosses = teamStanding?.losses ?? 0;
      const teamWinPct = teamStanding?.winPct ?? 0;
      const conferenceRank = teamStanding?.rank ?? null;
      const isEligible = leader.gamesPlayed >= requiredGames;
      const eligibilityProgressPct = Math.min(
        100,
        roundStat((leader.gamesPlayed / requiredGames) * 100, 1),
      );
      const rawScore = computeMvpCompositeScore(
        leader,
        teamWinPct,
        conferenceRank,
        maxTeamGames,
      );

      return {
        leader,
        teamWins,
        teamLosses,
        teamWinPct: roundStat(teamWinPct, 3),
        conferenceRank,
        isEligible,
        eligibilityProgressPct,
        mvpScore: roundStat(rawScore, 1),
      };
    });

  const enforceStrictEligibility = maxTeamGames >= requiredGames;
  scored.sort(
    (a, b) =>
      (enforceStrictEligibility
        ? Number(b.isEligible) - Number(a.isEligible)
        : 0) ||
      b.mvpScore - a.mvpScore ||
      b.leader.ppg - a.leader.ppg,
  );

  const top = scored.slice(0, limit);
  const totalTopScore = top.reduce(
    (acc, item) => acc + Math.max(0, item.mvpScore),
    0,
  );

  const candidates: MvpTrackerCandidateDto[] = top.map((item, index) => ({
    rank: index + 1,
    playerId: item.leader.playerId,
    firstName: item.leader.firstName,
    lastName: item.leader.lastName,
    position: item.leader.position,
    photoUrl: item.leader.photoUrl,
    team: item.leader.team,
    gamesPlayed: item.leader.gamesPlayed,
    requiredGames,
    isEligible: item.isEligible,
    eligibilityProgressPct: item.eligibilityProgressPct,
    ppg: item.leader.ppg,
    rpg: item.leader.rpg,
    apg: item.leader.apg,
    spg: item.leader.spg,
    bpg: item.leader.bpg,
    stocks: item.leader.stocks,
    fgPct: item.leader.fgPct,
    fg3Pct: item.leader.fg3Pct,
    teamWins: item.teamWins,
    teamLosses: item.teamLosses,
    teamWinPct: item.teamWinPct,
    conferenceRank: item.conferenceRank,
    mvpScore: item.mvpScore,
    sharePct:
      totalTopScore > 0
        ? roundStat((Math.max(0, item.mvpScore) / totalTopScore) * 100, 1)
        : 0,
  }));

  return {
    seasonLabel: '2026-27',
    requiredGames,
    generatedAt: new Date().toISOString(),
    candidates,
  };
}

export function formatMvpTrackerCsv(tracker: MvpTrackerDto): string {
  const header = [
    'Rank',
    'Player',
    'Team',
    'GP',
    'Eligible65',
    'PPG',
    'RPG',
    'APG',
    'Stocks',
    'FG%',
    'TeamRecord',
    'ConfRank',
    'MVPScore',
    'Share%',
  ].join(',');

  const rows = tracker.candidates.map((c) => {
    const playerName = `"${c.firstName} ${c.lastName}"`;
    const teamAbbr = c.team?.abbreviation ?? 'N/A';
    const record = `${c.teamWins}-${c.teamLosses}`;
    return [
      c.rank,
      playerName,
      teamAbbr,
      c.gamesPlayed,
      c.isEligible ? 'YES' : 'NO',
      c.ppg,
      c.rpg,
      c.apg,
      c.stocks,
      c.fgPct,
      record,
      c.conferenceRank ?? '',
      c.mvpScore,
      c.sharePct,
    ].join(',');
  });

  return [header, ...rows].join('\n');
}
