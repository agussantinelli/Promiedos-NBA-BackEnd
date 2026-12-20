import type { Conference, GameStatus, QuarterScores } from '../db/schema';

export interface ExternalBroadcaster {
  name: string;
  scope: 'national' | 'local' | 'streaming';
  url?: string;
}

export interface ExternalGameSnapshot {
  externalId: string;
  homeTeamAbbreviation: string;
  awayTeamAbbreviation: string;
  status: GameStatus;
  period: number | null;
  clock: string | null;
  homeScore: number | null;
  awayScore: number | null;
  quarterScores: QuarterScores | null;
  scheduledAt: Date;
  broadcasters: ExternalBroadcaster[];
}

export interface ExternalTeamStanding {
  teamAbbreviation: string;
  conference: Conference;
  wins: number;
  losses: number;
  homeWins: number;
  homeLosses: number;
  awayWins: number;
  awayLosses: number;
  isNbaCupWinner: boolean;
}

export interface ExternalNewsItem {
  externalId: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: Date;
  teamAbbreviations: string[];
}

export interface NbaDataProvider {
  readonly name: string;
  fetchScoreboardByDate(dateStr: string): Promise<ExternalGameSnapshot[]>;
  fetchStandings(): Promise<ExternalTeamStanding[]>;
  fetchNews(limit?: number): Promise<ExternalNewsItem[]>;
}
