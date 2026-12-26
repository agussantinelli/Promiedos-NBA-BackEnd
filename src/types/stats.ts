import type { GameTeamDto } from './game';

export type StatsMetric =
  'ppg' | 'apg' | 'rpg' | 'bpg' | 'spg' | 'stocks' | 'fgPct' | 'fg3Pct';

export interface PlayerGameBoxscoreDto {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
  started: boolean;
  didNotPlay?: boolean;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  stocks: number;
  turnovers: number;
  fgMade: number;
  fgAttempted: number;
  fg3Made: number;
  fg3Attempted: number;
  ftMade: number;
  ftAttempted: number;
  plusMinus: number;
}

export interface TeamGameBoxscoreDto {
  team: GameTeamDto;
  players: PlayerGameBoxscoreDto[];
}

export interface GameBoxscoreDto {
  away: TeamGameBoxscoreDto;
  home: TeamGameBoxscoreDto;
}

export interface PlayerRecentStatGameDto {
  gameId: number;
  scheduledAt: string;
  opponent: GameTeamDto;
  isHome: boolean;
  result?: 'W' | 'L' | null;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  stocks: number;
  plusMinus: number;
}

export interface PlayerSeasonStatsDto {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
  team: GameTeamDto | null;
  gamesPlayed: number;
  mpg: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  tpg: number;
  fgPct: number;
  fg3Pct: number;
  ftPct: number;
  recentGames: PlayerRecentStatGameDto[];
}

export interface StatsLeaderDto {
  rank: number;
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
  team: GameTeamDto | null;
  gamesPlayed: number;
  value: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  fgPct: number;
  fg3Pct: number;
}

export interface TeamInternalLeaderDto {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
  gamesPlayed: number;
  value: number;
}

export interface TeamStatsSummaryDto {
  teamId: number;
  gamesPlayed: number;
  ppg: number;
  oppg: number;
  ortg: number;
  drtg: number;
  netRtg: number;
  pace: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  fgPct: number;
  fg3Pct: number;
  ftPct: number;
  leaders: {
    ppg: TeamInternalLeaderDto[];
    apg: TeamInternalLeaderDto[];
    rpg: TeamInternalLeaderDto[];
    stocks: TeamInternalLeaderDto[];
  };
}

export interface MvpTrackerCandidateDto {
  rank: number;
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
  team: GameTeamDto | null;
  gamesPlayed: number;
  requiredGames: number;
  isEligible: boolean;
  eligibilityProgressPct: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  fgPct: number;
  fg3Pct: number;
  teamWins: number;
  teamLosses: number;
  teamWinPct: number;
  conferenceRank: number | null;
  mvpScore: number;
  sharePct: number;
}

export interface MvpTrackerDto {
  seasonLabel: string;
  requiredGames: number;
  generatedAt: string;
  candidates: MvpTrackerCandidateDto[];
}
