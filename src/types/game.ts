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
}
