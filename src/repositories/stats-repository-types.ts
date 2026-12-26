import type { GameStatus } from '../db/schema';
import type {
  ExternalGameBoxscore,
  ExternalLeagueLeader,
} from '../providers/nba-provider';
import type { GameTeamDto } from '../types/game';
import type { GameBoxscoreDto } from '../types/stats';

export interface GameBoxscoreMeta {
  id: number;
  externalId: string | null;
  status: GameStatus;
  homeScore?: number | null;
  awayScore?: number | null;
  homeTeam: GameTeamDto;
  awayTeam: GameTeamDto;
}

export interface PlayerStatQueryRow {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
  teamId: number | null;
  teamName: string | null;
  teamAbbreviation: string | null;
  teamCity: string | null;
  teamLogoUrl: string | null;
  teamPrimaryColor: string | null;
  gameId: number;
  scheduledAt: Date;
  homeTeamId: number;
  awayTeamId: number;
  homeScore?: number | null;
  awayScore?: number | null;
  homeTeamName: string;
  homeTeamAbbr: string;
  homeTeamCity: string;
  homeTeamLogo: string | null;
  homeTeamColor: string | null;
  awayTeamName: string;
  awayTeamAbbr: string;
  awayTeamCity: string;
  awayTeamLogo: string | null;
  awayTeamColor: string | null;
  started: boolean;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fgMade: number;
  fgAttempted: number;
  fg3Made: number;
  fg3Attempted: number;
  ftMade: number;
  ftAttempted: number;
  plusMinus: number;
}

export interface AggregatedPlayerStatRow {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
  teamId: number | null;
  teamName: string | null;
  teamAbbreviation: string | null;
  teamCity: string | null;
  teamLogoUrl: string | null;
  teamPrimaryColor: string | null;
  gamesPlayed: number;
  totalMinutes: number;
  totalPoints: number;
  totalRebounds: number;
  totalAssists: number;
  totalSteals: number;
  totalBlocks: number;
  totalFgMade?: number;
  totalFgAttempted?: number;
  totalFg3Made?: number;
  totalFg3Attempted?: number;
}

export interface StatsRepository {
  findGameBoxscoreMeta(gameId: number): Promise<GameBoxscoreMeta | null>;
  findGameBoxscore(
    gameId: number,
    homeTeam: GameTeamDto,
    awayTeam: GameTeamDto,
  ): Promise<GameBoxscoreDto | null>;
  upsertGameBoxscore(
    gameId: number,
    boxscore: ExternalGameBoxscore,
  ): Promise<void>;
  findPlayerStatRows(playerId: number): Promise<PlayerStatQueryRow[]>;
  findAllPlayerStatRows(teamId?: number): Promise<AggregatedPlayerStatRow[]>;
  findPlayerExternalId?(playerId: number): Promise<string | null>;
  resolveLeaderPlayerIds?(
    leaders: ExternalLeagueLeader[],
  ): Promise<Map<string, number>>;
}
