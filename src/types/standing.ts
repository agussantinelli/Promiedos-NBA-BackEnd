import type { Conference } from '../db/schema';

export interface TeamStandingDto {
  rank: number;
  teamId: number;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  logoUrl: string | null;
  played: number;
  wins: number;
  losses: number;
  winPct: number;
  gamesBehind: number;
  homeRecord: string;
  awayRecord: string;
  lastTen: string;
  streak: string;
  isNbaCupWinner: boolean;
}

export interface StandingsDto {
  east: TeamStandingDto[];
  west: TeamStandingDto[];
}

export type PlayoffRoundType =
  'PLAY_IN' | 'FIRST_ROUND' | 'CONF_SEMIS' | 'CONF_FINALS' | 'NBA_FINALS';

export interface PlayoffSeedTeamDto {
  seed: number;
  teamId: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
  wins: number;
  losses: number;
  winPct: number;
  played: number;
}

export interface PlayoffMatchupDto {
  id: string;
  round: PlayoffRoundType;
  conference: Conference | 'NBA';
  label: string;
  highSeed: PlayoffSeedTeamDto | null;
  lowSeed: PlayoffSeedTeamDto | null;
  highSeedLabel: string;
  lowSeedLabel: string;
}

export interface ConferencePlayoffBracketDto {
  directSeeds: PlayoffSeedTeamDto[];
  playInSeeds: PlayoffSeedTeamDto[];
  playInMatchups: PlayoffMatchupDto[];
  firstRound: PlayoffMatchupDto[];
  conferenceSemis: PlayoffMatchupDto[];
  conferenceFinals: PlayoffMatchupDto;
}

export interface PlayoffBracketDto {
  mode: 'PROJECTED' | 'ACTIVE';
  isPlayoffsDefault: boolean;
  regularSeasonEndLabel: string;
  maxGamesPlayed: number;
  minGamesPlayed: number;
  east: ConferencePlayoffBracketDto;
  west: ConferencePlayoffBracketDto;
  finals: PlayoffMatchupDto;
}
