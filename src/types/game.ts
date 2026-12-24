import type { BroadcasterInfo, GameStatus, QuarterScores } from '../db/schema';

export type BroadcasterDto = BroadcasterInfo;

export interface GameTeamDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
  primaryColor: string | null;
}

export type GamePhase = 'REGULAR' | 'PLAY_IN' | 'PLAYOFF';

export interface GameDto {
  id: number;
  status: GameStatus;
  period: number | null;
  clock: string | null;
  homeScore: number | null;
  awayScore: number | null;
  quarterScores: QuarterScores | null;
  broadcasters: BroadcasterDto[];
  scheduledAt: string;
  homeTeam: GameTeamDto;
  awayTeam: GameTeamDto;
  homeRecord?: string | null;
  awayRecord?: string | null;
  phase?: GamePhase;
  roundLabel?: string | null;
  gameNumber?: number | null;
  seriesStatus?: string | null;
  isElimination?: boolean;
}
