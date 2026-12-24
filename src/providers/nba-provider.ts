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
  lastTen?: string;
  streak?: string;
  oppg?: number;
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

export interface ExternalRosterPlayer {
  externalId: string;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  birthDate: string | null;
  height: string | null;
  photoUrl: string | null;
  birthPlace?: string | null;
  nationality?: string | null;
  weight?: string | null;
  draftYear?: number | null;
  draftRound?: number | null;
  draftPick?: number | null;
  draftTeam?: string | null;
  college?: string | null;
  experienceYears?: number | null;
}

export interface ExternalTeamRoster {
  headCoach: string | null;
  players: ExternalRosterPlayer[];
}

export interface ExternalBoxscorePlayerStat {
  externalId: string;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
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

export interface ExternalTeamBoxscore {
  teamAbbreviation: string;
  players: ExternalBoxscorePlayerStat[];
}

export interface ExternalGameBoxscore {
  teams: ExternalTeamBoxscore[];
}

export interface ExternalLeagueLeader {
  externalId: string;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
  teamAbbreviation: string;
  gamesPlayed: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  fgPct?: number;
  fg3Pct?: number;
}

export interface ExternalPlayerRecentGame {
  externalGameId: string;
  scheduledAt: string;
  isHome: boolean;
  opponentAbbreviation: string;
  opponentName: string;
  opponentLogoUrl: string | null;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  stocks: number;
}

export interface ExternalPlayerSeasonStats {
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
  recentGames?: ExternalPlayerRecentGame[];
}

export interface ExternalTeamSeasonStats {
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
}

export interface ExternalGameTeamRecords {
  homeRecord: string | null;
  awayRecord: string | null;
}

export interface NbaDataProvider {
  readonly name: string;
  fetchScoreboardByDate(dateStr: string): Promise<ExternalGameSnapshot[]>;
  fetchStandings(): Promise<ExternalTeamStanding[]>;
  fetchNews(limit?: number): Promise<ExternalNewsItem[]>;
  fetchTeamRoster?(teamAbbreviation: string): Promise<ExternalTeamRoster>;
  fetchTeamRecentGames?(
    teamAbbreviation: string,
    limit?: number,
  ): Promise<ExternalGameSnapshot[]>;
  fetchTeamSeasonStats?(
    teamAbbreviation: string,
  ): Promise<ExternalTeamSeasonStats | null>;
  fetchGameBoxscore?(
    externalGameId: string,
  ): Promise<ExternalGameBoxscore | null>;
  fetchGameTeamRecords?(
    externalGameId: string,
  ): Promise<ExternalGameTeamRecords | null>;
  fetchLeagueLeaders?(): Promise<ExternalLeagueLeader[]>;
  fetchPlayerSeasonStats?(
    externalPlayerId: string,
  ): Promise<ExternalPlayerSeasonStats | null>;
}
